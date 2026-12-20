# BookStack

**A Stack-Based Returned Book Tracker for a Public Library Returns Counter**
Data Structures and Algorithms (DSA) Final Project

## Group Members

- Aragoncillo, Mandy
- Basa, Annika
- Benigno, Dave Justine
- Catimbang, Seff
- Cayabyab, Jonie
- Comedia, Matt
- Dapilan, Jerome
- Orquez, Bernard Anthony
- Salvador, Marianne
- Santos, Mary Grace
- Sy, Gian


## Video Presentation

[Watch the video presentation here](https://drive.google.com/file/d/1KeE5rAY6bWB5obG2Qwv1k_1Dx-71st0y/view?usp=sharing)

## About the Project

BookStack is a web-based system that helps library staff record borrowed and returned books at a public library returns counter. Returned books are placed on a **stack** and reshelved in **Last In, First Out (LIFO)** order, so the most recently returned book is processed first.

### Features

- **Borrow Book:** records the borrower's name, email, contact number and the selected book. The due date is 7 days after borrowing.
- **Return Book:** finds a borrowing record, computes the overdue fine (₱5 per day), and requires payment confirmation before an overdue book can be returned.
- **Returned Book Stack:** shows the stack (maximum of 15 books) and a **peek** of the top book.
- **Process Book:** reshelves the top book of the stack (**pop**).
- **Book Catalog:** a list of 63 books with search that tolerates minor spelling mistakes.
- **Transaction History:** all borrowing records with their status and fines.
- **Email Notifications:** borrowing receipts, return confirmations, and due and overdue reminders sent through Gmail (optional).

### Data Structure Used

| Structure | Purpose |
|---|---|
| Stack (LIFO, capacity 15) | Holds returned books waiting to be reshelved. |

### Limitations

- The book list is fixed in the source code. There is no feature for adding, editing or removing books.
- Borrowing records are saved in the browser used at the counter and are not shared between devices.
- There are no user accounts or login.

## Requirements

- Python 3.10 or newer
- A web browser (Chrome, Edge or Firefox)

## Installation

1. Download or clone this repository, then open a terminal in the `DSA` folder (the one containing `app.py`).

2. Install the requirements:

   ```
   pip install -r requirements.txt
   ```

## Running the Software

```
python app.py
```

Then open **http://127.0.0.1:5000** in your browser.

To stop the program, press **Ctrl + C** in the terminal.

## Email Setup (Optional)

The system works without email setup. Borrowing and returning still work, but no emails are sent.

To enable email notifications:

1. Copy `.env.example` and rename the copy to `.env`.
2. Fill in your Gmail address and a Gmail **app password** (create one in your Google Account under Security, with 2-Step Verification turned on).
3. Restart the program.

Never share or upload your `.env` file.

## Running the Tests

From the `Data-Structure-Algorithm-GROUP_2-BSCPE2-3_BOOKSTACK` folder:

```
python -m unittest discover -s tests -v
```

The browser tests (stack, fines and search) need Playwright. Install it once:

```
pip install playwright
playwright install chromium
```

If Playwright is not installed, the browser tests are skipped and the rest still run.

## Project Structure

```
DSA/
├── app.py                  # Flask app: pages and email API
├── requirements.txt
├── .env.example            # Email settings template
├── services/
│   ├── contact_validation.py   # Contact number rules per country
│   └── email_service.py        # Email sending, reminders, database
├── static/
│   ├── css/style.css
│   └── js/script.js        # Book list, stack, fines and search logic
├── templates/              # HTML pages
└── tests/
    └── test_bookstack.py
```

## Technologies

Python, Flask, SQLite (email records), HTML, CSS, JavaScript
