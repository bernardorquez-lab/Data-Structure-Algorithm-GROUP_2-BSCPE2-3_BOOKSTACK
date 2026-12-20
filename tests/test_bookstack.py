import logging
import os
import sys
import tempfile
import threading
import time
import unittest
from pathlib import Path
from unittest import mock

PROJECT_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT_ROOT))


os.environ['BOOKSTACK_GMAIL_ADDRESS'] = ''
os.environ['BOOKSTACK_GMAIL_APP_PASSWORD'] = ''

import app as bookstack 
from services import email_service 
from services.contact_validation import PHONE_COUNTRIES, validate_contact  # noqa: E402

PAGES = ['/', '/dashboard', '/borrow-book', '/return-book', '/book-stack',
         '/process-book', '/history', '/books', '/about']


def transaction(**overrides):
    data = {
        'id': 'TXN-1',
        'bookId': 'BK-001',
        'bookTitle': 'Biology',
        'name': 'Juan Dela Cruz',
        'email': 'juan@example.com',
        'borrowDate': '2026-12-01',
        'borrowTime': '10:00',
        'dueDate': '2026-12-08',
        'contactCountry': 'ph',
        'contactNumber': '09171234567',
    }
    data.update(overrides)
    return data


class BookStackBackendTestCase(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        patches = [
            mock.patch.object(email_service, 'DATABASE_PATH',
                              Path(self.temp_dir.name) / 'test.sqlite3'),
            mock.patch.object(bookstack, 'start_reminder_scheduler'),
            mock.patch.object(bookstack.app.logger, 'exception'),  # quiet logs
            mock.patch.dict(os.environ, {'BOOKSTACK_GMAIL_ADDRESS': '',
                                         'BOOKSTACK_GMAIL_APP_PASSWORD': ''}),
        ]
        for patch in patches:
            patch.start()
            self.addCleanup(patch.stop)
        self.addCleanup(self.temp_dir.cleanup)
        bookstack.app.config['TESTING'] = True
        self.client = bookstack.app.test_client()

    def row_count(self):
        email_service.initialize_email_database()
        with email_service._database() as connection:
            return connection.execute(
                'SELECT COUNT(*) FROM email_transactions').fetchone()[0]



    def test_every_page_loads(self):
        for path in PAGES:
            with self.subTest(path):
                self.assertEqual(self.client.get(path).status_code, 200)

    def test_unknown_page_returns_not_found(self):
        self.assertEqual(self.client.get('/no-such-page').status_code, 404)

    def test_borrow_page_lists_the_supported_countries(self):
        page = self.client.get('/borrow-book')

        for country in PHONE_COUNTRIES.values():
            self.assertIn(country['name'].encode(), page.data)


    def test_every_example_number_is_accepted(self):
        for key, country in PHONE_COUNTRIES.items():
            with self.subTest(key):
                self.assertEqual(validate_contact(key, country['example']), (True, ''))

    def test_invalid_contact_numbers_are_rejected(self):
        bad_numbers = {
            'too short': '12345',
            'too long': '091712345678',
            'letters': '0917abcdefg',
            'wrong prefix': '08171234567',
            'empty': '',
            'spaces': '0917 123 4567',
        }
        for label, number in bad_numbers.items():
            with self.subTest(label):
                valid, error = validate_contact('ph', number)
                self.assertFalse(valid)
                self.assertIn('Philippines', error)

    def test_unknown_country_is_rejected(self):
        self.assertEqual(validate_contact('xx', '09171234567'),
                         (False, 'Choose a supported country.'))
        self.assertFalse(validate_contact(None, '09171234567')[0])



    def test_borrow_is_saved_even_when_email_is_not_set_up(self):
        response = self.client.post('/api/email/borrow', json=transaction())

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.get_json()['ok'])
        self.assertFalse(response.get_json()['email_sent'])
        self.assertEqual(self.row_count(), 1)

    def test_borrowing_the_same_transaction_twice_is_a_duplicate(self):
        self.client.post('/api/email/borrow', json=transaction())

        second = self.client.post('/api/email/borrow', json=transaction())

        self.assertTrue(second.get_json()['duplicate'])
        self.assertEqual(self.row_count(), 1)

    def test_borrow_rejects_a_bad_contact_number(self):
        response = self.client.post('/api/email/borrow',
                                    json=transaction(contactNumber='123'))

        self.assertEqual(response.status_code, 400)
        self.assertFalse(response.get_json()['ok'])
        self.assertEqual(self.row_count(), 0)

    def test_borrow_rejects_incomplete_or_invalid_details(self):
        bad_payloads = {
            'no name': ({'name': ''}, 'full name'),
            'no title': ({'bookTitle': ''}, 'select a book'),
            'no due date': ({'dueDate': ''}, 'due date'),
            'email without at sign': ({'email': 'juan.example.com'}, 'valid email'),
            'email starts with at sign': ({'email': '@example.com'}, 'valid email'),
            'email ends with at sign': ({'email': 'juan@'}, 'valid email'),
        }
        for label, (override, expected) in bad_payloads.items():
            with self.subTest(label):
                response = self.client.post('/api/email/borrow',
                                            json=transaction(**override))
                self.assertEqual(response.status_code, 400)
                self.assertIn(expected, response.get_json()['error'].lower())
        self.assertEqual(self.row_count(), 0)

    def test_borrow_with_no_json_body_is_rejected(self):
        response = self.client.post('/api/email/borrow', data='not json')

        self.assertEqual(response.status_code, 400)



    def test_return_needs_a_return_date(self):
        response = self.client.post('/api/email/return', json=transaction())

        self.assertEqual(response.status_code, 400)
        self.assertIn('returned transaction', response.get_json()['error'])

    def test_return_is_saved_with_its_fine(self):
        response = self.client.post('/api/email/return', json=transaction(
            returnDate='2026-12-10', returnTime='09:30', fine=10, paid=True))

        self.assertEqual(response.status_code, 200)
        with email_service._database() as connection:
            row = connection.execute('SELECT * FROM email_transactions').fetchone()
        self.assertEqual(row['return_date'], '2026-12-10')
        self.assertEqual(row['fine_amount'], 10)
        self.assertEqual(row['paid'], 1)


    def test_sync_rejects_records_that_are_not_a_list(self):
        response = self.client.post('/api/email/sync', json={'records': 'oops'})

        self.assertEqual(response.status_code, 400)

    def test_sync_saves_valid_records_and_skips_invalid_ones(self):
        response = self.client.post('/api/email/sync', json={'records': [
            transaction(id='TXN-1'),
            transaction(id='TXN-2', email='bad-email'),
            'not a record',
            transaction(id='TXN-3'),
        ]})

        self.assertEqual(response.get_json(), {'ok': True, 'synced': 2})
        self.assertEqual(self.row_count(), 2)

    def test_sync_updates_an_existing_record_instead_of_duplicating_it(self):
        self.client.post('/api/email/sync', json={'records': [transaction()]})
        self.client.post('/api/email/sync', json={'records': [
            transaction(returnDate='2026-12-09', fine=5)]})

        self.assertEqual(self.row_count(), 1)
        with email_service._database() as connection:
            row = connection.execute('SELECT * FROM email_transactions').fetchone()
        self.assertEqual(row['return_date'], '2026-12-09')



    def test_sending_without_gmail_settings_raises_a_clear_error(self):
        record = email_service._record_from_payload(transaction())

        with self.assertRaises(RuntimeError):
            email_service.send_notification(bookstack.app, 'receipt', record)

    def test_overdue_email_shows_five_pesos_per_day(self):
        record = email_service._record_from_payload(transaction(dueDate='2026-12-08'))
        today = email_service.date(2026, 12, 11)  # 3 days late

        with mock.patch.dict(os.environ, {'BOOKSTACK_GMAIL_ADDRESS': 'lib@example.com',
                                          'BOOKSTACK_GMAIL_APP_PASSWORD': 'secret'}), \
                mock.patch.object(email_service.smtplib, 'SMTP') as smtp:
            email_service.send_notification(bookstack.app, 'overdue', record, today=today)

        message = smtp.return_value.__enter__.return_value.send_message.call_args[0][0]
        self.assertIn('Overdue', message['Subject'])
        self.assertEqual(message['To'], 'juan@example.com')
        self.assertIn('15', message.get_body(('plain',)).get_content())

    def test_reminders_do_nothing_without_gmail_settings(self):
        self.client.post('/api/email/sync', json={'records': [transaction()]})

        self.assertEqual(email_service.send_due_reminders(bookstack.app), 0)

    def test_overdue_book_gets_one_reminder_per_day(self):
        self.client.post('/api/email/sync', json={'records': [transaction()]})

        with mock.patch.dict(os.environ, {'BOOKSTACK_GMAIL_ADDRESS': 'lib@example.com',
                                          'BOOKSTACK_GMAIL_APP_PASSWORD': 'secret'}), \
                mock.patch.object(email_service, 'send_notification') as send:
            first = email_service.send_due_reminders(bookstack.app)
            second = email_service.send_due_reminders(bookstack.app)

        self.assertEqual((first, second), (1, 0))
        self.assertEqual(send.call_args[0][1], 'overdue')

    def test_returned_books_get_no_reminder(self):
        self.client.post('/api/email/sync', json={'records': [
            transaction(returnDate='2026-12-05')]})

        with mock.patch.dict(os.environ, {'BOOKSTACK_GMAIL_ADDRESS': 'lib@example.com',
                                          'BOOKSTACK_GMAIL_APP_PASSWORD': 'secret'}), \
                mock.patch.object(email_service, 'send_notification') as send:
            sent = email_service.send_due_reminders(bookstack.app)

        self.assertEqual(sent, 0)
        send.assert_not_called()


try:
    from playwright.sync_api import sync_playwright
except ImportError:  
    sync_playwright = None


@unittest.skipIf(sync_playwright is None,
                 'Install Playwright to run the browser tests '
                 '(pip install playwright, then: playwright install chromium)')
class BookStackBrowserTestCase(unittest.TestCase):
    """Tests the stack, fines and search, which run in static/js/script.js."""

    STORAGE_KEY = 'bookstack-demo-v1'

    @classmethod
    def setUpClass(cls):
        from werkzeug.serving import make_server
        logging.getLogger('werkzeug').setLevel(logging.ERROR)
        cls.temp_dir = tempfile.TemporaryDirectory()
        cls.patches = [
            mock.patch.object(email_service, 'DATABASE_PATH',
                              Path(cls.temp_dir.name) / 'test.sqlite3'),
            mock.patch.object(bookstack, 'start_reminder_scheduler'),
            mock.patch.object(bookstack.app.logger, 'exception'),
        ]
        for patch in cls.patches:
            patch.start()
        cls.server = make_server('127.0.0.1', 0, bookstack.app)
        cls.base = f'http://127.0.0.1:{cls.server.server_port}'
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.playwright = sync_playwright().start()
        try:
            cls.browser = cls.playwright.chromium.launch()
        except Exception as error:
            cls.tearDownClass()
            raise unittest.SkipTest(f'Chromium is not installed: {error}')

    @classmethod
    def tearDownClass(cls):
        if getattr(cls, 'browser', None):
            cls.browser.close()
        cls.playwright.stop()
        cls.server.shutdown()
        for patch in cls.patches:
            patch.stop()
        cls.temp_dir.cleanup()

    def setUp(self):
        self.page = self.browser.new_page()
        self.page.route(lambda url: not url.startswith(self.base),
                        lambda route: route.abort())  
        self.addCleanup(self.page.close)
        self.page.goto(self.base + '/about')
        self.page.evaluate('localStorage.clear()')

    def open(self, path):
        self.page.goto(self.base + path)

    def state(self):
        return self.page.evaluate(
            f"JSON.parse(localStorage.getItem('{self.STORAGE_KEY}')) || "
            "{records: [], stack: []}")

    def is_open(self, element_id):
        return self.page.evaluate(f"document.getElementById('{element_id}').open")

    def borrow(self, book_id, name='Juan Dela Cruz', contact='09171234567'):
        self.open(f'/borrow-book?book={book_id}')
        self.page.fill('#borrower-name', name)
        self.page.fill('#borrower-email', 'juan@example.com')
        self.page.fill('#borrower-contact', contact)
        self.page.check('#borrow-policy-agreement', force=True)
        self.page.click('#borrow-form [type=submit]')
        time.sleep(0.2)
        if self.is_open('borrow-confirmation-modal'):
            self.page.click('#final-confirm-borrow')
            time.sleep(0.6)

    def return_book(self, book_id):
        self.open(f'/return-book?book={book_id}')
        self.page.click('#confirm-return-button')
        self.page.click('#final-confirm-return')
        time.sleep(0.6)

    def reshelve_top(self):
        self.open('/process-book')
        for checkbox in ('process-verify-book', 'process-check-condition',
                         'process-confirm-shelf'):
            if self.page.query_selector('#' + checkbox):
                self.page.check('#' + checkbox, force=True)
        self.page.click('#confirm-process-button')
        time.sleep(0.2)
        self.page.click('#final-confirm-process')
        time.sleep(0.3)

    def load_state(self, records, stack):
        import json
        self.page.evaluate('s => localStorage.setItem("%s", s)' % self.STORAGE_KEY,
                           json.dumps({'records': records, 'stack': stack}))

    @staticmethod
    def record(txn, book, due='2026-12-24', returned=None):
        data = {'id': txn, 'bookId': book, 'name': 'Ana', 'email': 'ana@example.com',
                'contact': '1', 'borrowDate': '2026-12-17', 'borrowTime': '10:00',
                'dueDate': due, 'fine': 0, 'paid': False}
        if returned:
            data['returnDate'] = returned
        return data

    def test_borrowing_an_available_book_saves_a_record(self):
        self.borrow('BK-001')

        self.assertEqual(len(self.state()['records']), 1)

    def test_returned_books_are_pushed_on_top_of_the_stack(self):
        for book in ('BK-001', 'BK-002', 'BK-003'):
            self.borrow(book)
        for book in ('BK-001', 'BK-002', 'BK-003'):
            self.return_book(book)

        self.assertEqual(self.state()['stack'], ['BK-001', 'BK-002', 'BK-003'])

    def test_peek_shows_the_top_book_without_removing_it(self):
        for book in ('BK-001', 'BK-002'):
            self.borrow(book)
            self.return_book(book)

        self.open('/book-stack')
        self.page.click('#peek-stack-button')

        self.assertEqual(self.page.inner_text('#peek-book-number'), 'BK-002')
        self.assertEqual(len(self.state()['stack']), 2)

    def test_pop_removes_the_last_returned_book_first(self):
        for book in ('BK-001', 'BK-002', 'BK-003'):
            self.borrow(book)
            self.return_book(book)

        self.reshelve_top()

        self.assertEqual(self.state()['stack'], ['BK-001', 'BK-002'])

    def test_pop_is_blocked_when_the_stack_is_empty(self):
        self.open('/process-book')

        self.assertTrue(self.page.is_disabled('#confirm-process-button'))

    def test_return_is_blocked_when_the_stack_is_full(self):
        shelved = [f'BK-{number:03}' for number in range(10, 25)]
        records = [self.record(f'TXN-{i}', book, returned='2026-12-17')
                   for i, book in enumerate(shelved)]
        records.append(self.record('TXN-99', 'BK-030'))
        self.load_state(records, shelved)

        self.open('/return-book?book=BK-030')

        self.assertTrue(self.page.is_disabled('#confirm-return-button'))
        self.assertEqual(len(self.state()['stack']), 15)


    def test_overdue_fine_is_five_pesos_per_day(self):
        self.load_state([self.record('TXN-1', 'BK-005', due='2026-12-08')], [])

        self.open('/return-book?book=BK-005')
        days = int(self.page.inner_text('#return-overdue-days'))
        fine = float(self.page.inner_text('#return-total-fine').replace('₱', ''))

        self.assertGreater(days, 0)
        self.assertEqual(fine, 5 * days)

    def test_overdue_return_needs_the_fine_to_be_paid_first(self):
        self.load_state([self.record('TXN-1', 'BK-005', due='2026-12-08')], [])

        self.open('/return-book?book=BK-005')

        self.assertTrue(self.page.is_disabled('#confirm-return-button'))


    def search_count(self, text):
        self.open('/books')
        self.page.fill('#catalog-search-input', text)
        return int(self.page.inner_text('#catalog-result-count'))

    def test_searching_a_book_number_shows_only_that_book(self):
        self.assertEqual(self.search_count('BK-012'), 1)

    def test_search_handles_typing_errors(self):
        for typo in ('Biolgy', 'Chemisty', 'Calclus'):
            with self.subTest(typo):
                self.assertGreaterEqual(self.search_count(typo), 1)

    def test_search_with_no_match_shows_zero_results(self):
        self.assertEqual(self.search_count('zzzzqqqq'), 0)


    def test_wrong_contact_number_is_rejected(self):
        self.borrow('BK-004', contact='12345')

        self.assertEqual(self.state()['records'], [])

    def test_blank_name_is_rejected_with_a_clear_message(self):
        self.borrow('BK-004', name='    ')

        toast = self.page.inner_text('#toast-container').lower()
        self.assertEqual(self.state()['records'], [])
        self.assertIn('name', toast)


if __name__ == '__main__':
    unittest.main()
