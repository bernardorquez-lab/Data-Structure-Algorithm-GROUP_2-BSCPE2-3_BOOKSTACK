"use strict";
const BOOKS = [
  {
    "id": "BK-001",
    "title": "Accessibility Resources for PWD",
    "call": "SC 362.4 A22",
    "category": "Special Collections",
    "shelf": "Shelf 36"
  },
  {
    "id": "BK-002",
    "title": "Anatomy and Physiology",
    "call": "612 T67",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 7"
  },
  {
    "id": "BK-003",
    "title": "Artificial Intelligence: A Modern Approach",
    "call": "006.3 R86",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 13"
  },
  {
    "id": "BK-004",
    "title": "Biology",
    "call": "570 R38",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 7"
  },
  {
    "id": "BK-005",
    "title": "Calculus: Early Transcendentals",
    "call": "515 S74",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 8"
  },
  {
    "id": "BK-006",
    "title": "Chemistry: The Central Science",
    "call": "540 B76",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 6"
  },
  {
    "id": "BK-007",
    "title": "Computer Networks",
    "call": "004.6 T36",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 11"
  },
  {
    "id": "BK-008",
    "title": "Data Analysis for Beginners",
    "call": "005.7 B45",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 12"
  },
  {
    "id": "BK-009",
    "title": "Data Communications and Networking",
    "call": "004.6 F67",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 11"
  },
  {
    "id": "BK-010",
    "title": "Data Mining: Concepts and Techniques",
    "call": "006.312 H36",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 12"
  },
  {
    "id": "BK-011",
    "title": "Data Structures and Algorithms in Python",
    "call": "005.73 G66",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 12"
  },
  {
    "id": "BK-012",
    "title": "Database System Concepts",
    "call": "005.74 S55",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 12"
  },
  {
    "id": "BK-013",
    "title": "Developmental Psychology",
    "call": "155 S36",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 15"
  },
  {
    "id": "BK-014",
    "title": "Diary of a Wimpy Kid",
    "call": "J FIC KIN",
    "category": "Children & Young Adult",
    "shelf": "Shelf 29"
  },
  {
    "id": "BK-015",
    "title": "Differential Equations",
    "call": "515.35 Z55",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 8"
  },
  {
    "id": "BK-016",
    "title": "Digital Design",
    "call": "621.3815 M36",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 10"
  },
  {
    "id": "BK-017",
    "title": "Directory of Philippine Libraries",
    "call": "REF 027.0599 D57",
    "category": "General Reference",
    "shelf": "Shelf 5"
  },
  {
    "id": "BK-018",
    "title": "Disaster Risk Reduction",
    "call": "363.34 D57",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 16"
  },
  {
    "id": "BK-019",
    "title": "Discrete Mathematics and Its Applications",
    "call": "511.1 R67",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 8"
  },
  {
    "id": "BK-020",
    "title": "Educational Psychology",
    "call": "370.15 W65",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 17"
  },
  {
    "id": "BK-021",
    "title": "El Filibusterismo",
    "call": "FIL 863 R59e",
    "category": "Filipiniana",
    "shelf": "Shelf 1"
  },
  {
    "id": "BK-022",
    "title": "Encyclopedia of the Philippines",
    "call": "REF 959.9 E53",
    "category": "General Reference",
    "shelf": "Shelf 4"
  },
  {
    "id": "BK-023",
    "title": "Engineering Mechanics: Dynamics",
    "call": "620.1 H53",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 10"
  },
  {
    "id": "BK-024",
    "title": "Environmental Science",
    "call": "363.7 M55",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 7"
  },
  {
    "id": "BK-025",
    "title": "Financial Accounting",
    "call": "657 W45",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 20"
  },
  {
    "id": "BK-026",
    "title": "Florante at Laura",
    "call": "FIL 899.2111 B35f",
    "category": "Filipiniana",
    "shelf": "Shelf 1"
  },
  {
    "id": "BK-027",
    "title": "Fundamentals of Physics",
    "call": "530 H35",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 6"
  },
  {
    "id": "BK-028",
    "title": "Handbook of Chemistry and Physics",
    "call": "REF 540.2 H36",
    "category": "General Reference",
    "shelf": "Shelf 5"
  },
  {
    "id": "BK-029",
    "title": "Ibong Adarna",
    "call": "FIL 899.2111 I26",
    "category": "Filipiniana",
    "shelf": "Shelf 1"
  },
  {
    "id": "BK-030",
    "title": "Introduction to Algorithms",
    "call": "005.1 C67",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 12"
  },
  {
    "id": "BK-031",
    "title": "Introduction to Literature",
    "call": "808 A35",
    "category": "Fiction & Literature",
    "shelf": "Shelf 25"
  },
  {
    "id": "BK-032",
    "title": "Introduction to Psychology",
    "call": "150 M87",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 15"
  },
  {
    "id": "BK-033",
    "title": "Local Tourism Guide: Calabarzon",
    "call": "SC 915.9 C35",
    "category": "Special Collections",
    "shelf": "Shelf 36"
  },
  {
    "id": "BK-034",
    "title": "Manila Bulletin",
    "call": "PER-002",
    "category": "Periodicals",
    "shelf": "Shelf 32"
  },
  {
    "id": "BK-035",
    "title": "Manilaniana: A History of Manila",
    "call": "FIL 959.916 M36",
    "category": "Filipiniana",
    "shelf": "Shelf 3"
  },
  {
    "id": "BK-036",
    "title": "Merriam-Webster Collegiate Dictionary",
    "call": "REF 423 M47",
    "category": "General Reference",
    "shelf": "Shelf 4"
  },
  {
    "id": "BK-037",
    "title": "National Geographic",
    "call": "PER-003",
    "category": "Periodicals",
    "shelf": "Shelf 33"
  },
  {
    "id": "BK-038",
    "title": "Noli Me Tangere",
    "call": "FIL 863 R59n",
    "category": "Filipiniana",
    "shelf": "Shelf 1"
  },
  {
    "id": "BK-039",
    "title": "Philippine Daily Inquirer",
    "call": "PER-001",
    "category": "Periodicals",
    "shelf": "Shelf 32"
  },
  {
    "id": "BK-040",
    "title": "Philippine Folk Literature",
    "call": "FIL 398.2 P45",
    "category": "Filipiniana",
    "shelf": "Shelf 2"
  },
  {
    "id": "BK-041",
    "title": "Philippine History",
    "call": "FIL 959.9 Z35",
    "category": "Filipiniana",
    "shelf": "Shelf 2"
  },
  {
    "id": "BK-042",
    "title": "Philippine Journal of Science",
    "call": "PER-005",
    "category": "Periodicals",
    "shelf": "Shelf 33"
  },
  {
    "id": "BK-043",
    "title": "Philippine Politics and Governance",
    "call": "FIL 320.9599 P55",
    "category": "Filipiniana",
    "shelf": "Shelf 3"
  },
  {
    "id": "BK-044",
    "title": "Pride and Prejudice",
    "call": "FIC AUS",
    "category": "Fiction & Literature",
    "shelf": "Shelf 26"
  },
  {
    "id": "BK-045",
    "title": "Principles of Economics",
    "call": "330 M36",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 20"
  },
  {
    "id": "BK-046",
    "title": "Principles of Marketing",
    "call": "658.8 K68",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 21"
  },
  {
    "id": "BK-047",
    "title": "Probability and Statistics for Engineers",
    "call": "519.2 W35",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 9"
  },
  {
    "id": "BK-048",
    "title": "Republic Acts of the Philippines",
    "call": "GOVDOC 349.599 R47",
    "category": "Special Collections",
    "shelf": "Shelf 35"
  },
  {
    "id": "BK-049",
    "title": "Si Pagong at Si Matsing",
    "call": "J 398.2 P34",
    "category": "Children & Young Adult",
    "shelf": "Shelf 29"
  },
  {
    "id": "BK-050",
    "title": "Sociology: A Brief Introduction",
    "call": "301 S34",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 15"
  },
  {
    "id": "BK-051",
    "title": "The 1987 Philippine Constitution",
    "call": "GOVDOC 342.599 C66",
    "category": "Special Collections",
    "shelf": "Shelf 35"
  },
  {
    "id": "BK-052",
    "title": "The Alchemist",
    "call": "FIC COE",
    "category": "Fiction & Literature",
    "shelf": "Shelf 27"
  },
  {
    "id": "BK-053",
    "title": "The Hunger Games",
    "call": "YA FIC COL",
    "category": "Children & Young Adult",
    "shelf": "Shelf 30"
  },
  {
    "id": "BK-054",
    "title": "The Little Prince",
    "call": "J FIC SAI",
    "category": "Children & Young Adult",
    "shelf": "Shelf 29"
  },
  {
    "id": "BK-055",
    "title": "The World Almanac and Book of Facts",
    "call": "REF 031.02 W67",
    "category": "General Reference",
    "shelf": "Shelf 5"
  },
  {
    "id": "BK-056",
    "title": "Thesis: Enrollment System for Small Schools",
    "call": "THESIS 2022-007",
    "category": "Special Collections",
    "shelf": "Shelf 34"
  },
  {
    "id": "BK-057",
    "title": "Thesis: Study Habits of College Students",
    "call": "THESIS 2021-023",
    "category": "Special Collections",
    "shelf": "Shelf 34"
  },
  {
    "id": "BK-058",
    "title": "Time Magazine",
    "call": "PER-004",
    "category": "Periodicals",
    "shelf": "Shelf 33"
  },
  {
    "id": "BK-059",
    "title": "To Kill a Mockingbird",
    "call": "FIC LEE",
    "category": "Fiction & Literature",
    "shelf": "Shelf 26"
  },
  {
    "id": "BK-060",
    "title": "Trese: Murder on Balete Drive",
    "call": "FIC TAN",
    "category": "Fiction & Literature",
    "shelf": "Shelf 28"
  },
  {
    "id": "BK-061",
    "title": "Vertical File: Local News Clippings",
    "call": "VF-001",
    "category": "Periodicals",
    "shelf": "Shelf 33"
  },
  {
    "id": "BK-062",
    "title": "World Atlas",
    "call": "REF 912 W67",
    "category": "General Reference",
    "shelf": "Shelf 4"
  },
  {
    "id": "BK-063",
    "title": "World History",
    "call": "909 S74",
    "category": "General Circulation (Non-Fiction)",
    "shelf": "Shelf 18"
  }
];
const MAX_CAPACITY=15, DAILY_FINE=5, KEY='bookstack-demo-v1';
const $=id=>document.getElementById(id);
const text=(id,v)=>{if($(id))$(id).textContent=v;};
const show=(id,v)=>{if($(id))$(id).hidden=!v;};
const val=(id,v)=>{if($(id))$(id).value=v;};
const on=(id,event,fn)=>$(id)?.addEventListener(event,fn);
const get=id=>$(id)?.value||'';
const money=n=>'₱'+Number(n).toFixed(2);
const icons=()=>window.lucide?.createIcons();
const date=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Manila',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const time=()=>new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Manila',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date());
function addDays(d,n){const x=new Date(d+'T00:00:00Z');x.setUTCDate(x.getUTCDate()+n);return x.toISOString().slice(0,10);}
const late=r=>Math.max(0,Math.round((Date.parse(r.returnDate||date())-Date.parse(r.dueDate))/86400000));
let state={records:[],stack:[]};
try{const saved=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(saved?.records)&&Array.isArray(saved?.stack))state=saved;}catch(e){console.warn(e);}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){toast('Demo storage unavailable','error');}render();syncEmailRecords().catch(e=>console.warn('Could not sync email reminders',e));}
async function syncEmailRecords(){
    const records=state.records.map(record=>({...record,bookTitle:book(record.bookId)?.title||''}));
    const response=await fetch('/api/email/sync',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({records})});
    if(!response.ok)throw new Error(`Email sync failed (${response.status})`);
}
const book=id=>BOOKS.find(b=>b.id===id);
const active=id=>state.records.find(r=>r.bookId===id&&!r.returnDate);
const status=b=>state.stack.includes(b.id)?'returned':active(b.id)?(late(active(b.id))?'overdue':'borrowed'):'available';
const recordStatus=r=>r.shelvedDate?'shelved':r.returnDate?'returned':late(r)?'overdue':'borrowed';
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function badge(id,s){if($(id)){$(id).className='status-badge status-'+s;text(id,cap(s));}}
function toast(message,type='success'){const host=$('toast-container');if(!host){alert(message);return;}const el=document.createElement('div');el.className='toast toast-'+type;el.textContent=message;host.append(el);setTimeout(()=>el.remove(),4000);}
function dialog(id,open){const d=$(id);if(d){if(open&&!d.open)d.showModal();else if(!open&&d.open)d.close();}}
function push(id){if(state.stack.length>=MAX_CAPACITY||state.stack.includes(id))return false;state.stack.push(id);return true;}
function peek(){return state.stack.at(-1)||null;}
function pop(){return state.stack.pop()||null;}
function distance(a,b){let row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next;}return row[b.length];}
function score(q,s){q=q.toLowerCase().trim();s=s.toLowerCase();if(!q||s.includes(q))return 0;return Math.min(...s.split(/\s+/).map(w=>distance(q,w)));}
function matches(q,s,item){const idQuery=q.trim().replace(/\\+$/,'').toUpperCase();if(/^BK(?:-.*)?$/.test(idQuery))return String(item?.id||'').toUpperCase().startsWith(idQuery);return score(q,s)<=(q.trim().length<4?0:q.trim().length<7?1:2);}
function autocomplete(input,list,source,label,select,change=()=>{}){const i=$(input),l=$(list);if(!i||!l)return;let options=[],index=-1;function close(){l.hidden=true;index=-1;}function choose(o){i.value=label(o);close();select(o);}i.addEventListener('input',()=>{change();l.replaceChildren();index=-1;const q=i.value.trim();options=q?source().filter(o=>matches(q,label(o),o)).sort((a,b)=>score(q,label(a))-score(q,label(b))).slice(0,8):[];for(const o of options){const b=document.createElement('button');b.type='button';b.className='autocomplete-item';b.textContent=label(o);b.onclick=()=>choose(o);l.append(b);}l.hidden=!options.length;});i.addEventListener('keydown',e=>{if(l.hidden)return;if(e.key==='Escape')close();if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();index=(index+(e.key==='ArrowDown'?1:-1)+options.length)%options.length;Array.from(l.children).forEach((b,j)=>b.classList.toggle('active',j===index));}if(e.key==='Enter'&&index>=0){e.preventDefault();choose(options[index]);}});document.addEventListener('click',e=>{if(e.target!==i&&!l.contains(e.target))close();});}
const labelBook=b=>`${b.title} · ${b.call} · ${b.id} · ${b.category} · ${b.shelf}`;
function clock(){text('current-date',date());text('current-time',time());}
function theme(t){document.documentElement.dataset.theme=t;localStorage.setItem('theme',t);document.querySelectorAll('[data-theme-value]').forEach(e=>e.classList.toggle('active',e.dataset.themeValue===t));}
function mode(m){document.documentElement.dataset.mode=m;localStorage.setItem('mode',m);const i=$('mode-icon');if(i){i.setAttribute('data-lucide',m==='dark'?'sun':'moon');icons();}}
function initAppearance(){theme(localStorage.getItem('theme')||'rose');mode(localStorage.getItem('mode')||'light');on('theme-toggle','click',()=>show('theme-menu',$('theme-menu').hidden));document.querySelectorAll('[data-theme-value]').forEach(e=>e.onclick=()=>{theme(e.dataset.themeValue);show('theme-menu',false);});on('dark-mode-toggle','click',()=>mode(document.documentElement.dataset.mode==='dark'?'light':'dark'));const sidebar=v=>{ $('sidebar')?.classList.toggle('open',v);$('sidebar-overlay')?.classList.toggle('open',v);};on('sidebar-toggle','click',()=>sidebar(!$('sidebar')?.classList.contains('open')));on('sidebar-overlay','click',()=>sidebar(false));clock();setInterval(clock,1000);}
let selectedBorrow=null,selectedReturn=null;
function fillBook(prefix,b){for(const [k,v] of Object.entries({title:b.title,number:b.id,category:b.category,call:b.call,shelf:b.shelf}))text(prefix+k,v);}
function borrowSummary(){text('summary-borrower',get('borrower-name')||'—');text('summary-book',selectedBorrow?.title||'—');text('summary-borrow-date',date());text('summary-due-date',addDays(date(),7));val('borrow-date',date());val('borrow-time',time());val('borrow-due-date',addDays(date(),7));text('borrow-due-display',addDays(date(),7));}
function chooseBorrow(b){selectedBorrow=b;val('selected-book-id',b?.id||'');show('borrow-selected-book',!!b);show('borrow-book-empty',!b);if(b){fillBook('borrow-selected-',b);badge('borrow-selected-status','available');}borrowSummary();}
function validateBorrowerName(){
    const input=$('borrower-name');if(!input)return true;
    const name=input.value.trim(),characters=Array.from(name),isLetter=character=>/\p{L}/u.test(character);
    const valid=characters.length>=2&&characters.length<=100&&characters.some(isLetter)&&characters.every(character=>isLetter(character)||" .'-’".includes(character));
    input.setCustomValidity(!name?"Please enter the borrower's full name.":valid?'':'Please enter a valid full name (2–100 characters; use letters and common name punctuation).');
    return valid;
}
function validateBorrowerEmail(){
    const input=$('borrower-email');if(!input)return true;
    const email=input.value.trim(),valid=/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)&&!input.validity.typeMismatch;
    input.setCustomValidity(!email?"Please enter the borrower's email address.":valid?'':'Please enter a valid email address, for example name@example.com.');
    return valid;
}
function updateBorrowerContact(showError=false){
    const countrySelect=$('borrower-country'),phoneInput=$('borrower-contact'),hint=$('borrower-contact-hint');
    if(!countrySelect||!phoneInput||!hint)return false;
    const option=countrySelect.selectedOptions[0];
    const digits=Number(option.dataset.digits),pattern=option.dataset.pattern,example=option.dataset.example;
    phoneInput.maxLength=digits;phoneInput.pattern=pattern;phoneInput.placeholder=example;
    phoneInput.value=phoneInput.value.replace(/\D/g,'');
    const number=phoneInput.value,valid=new RegExp(`^(?:${pattern})$`).test(number);
    const countryName=option.textContent.trim().split(' (')[0];
    const errorMessage=number?`${countryName} number is invalid. ${option.dataset.hint} Example: ${example}.`:`Please enter a ${countryName} contact number. ${option.dataset.hint} Example: ${example}.`;
    const invalid=!number||!valid;
    phoneInput.setCustomValidity(invalid?errorMessage:'');
    hint.textContent=invalid&&showError?errorMessage:`${option.textContent.trim()} — ${option.dataset.hint} Example: ${example}.`;
    hint.classList.toggle('is-error',invalid&&showError);
    return !invalid;
}
function initBorrow(){
    const f=$('borrow-form');if(!f)return;f.method='post';
    const countrySelect=$('borrower-country'),phoneInput=$('borrower-contact'),nameInput=$('borrower-name'),emailInput=$('borrower-email');let contactTouched=false;
    countrySelect?.addEventListener('change',()=>{contactTouched=contactTouched||!!phoneInput.value;updateBorrowerContact(contactTouched);});
    phoneInput?.addEventListener('input',()=>{contactTouched=true;updateBorrowerContact(true);});
    phoneInput?.addEventListener('blur',()=>{contactTouched=true;updateBorrowerContact(true);});
    nameInput?.addEventListener('input',()=>{validateBorrowerName();borrowSummary();});
    nameInput?.addEventListener('blur',validateBorrowerName);
    emailInput?.addEventListener('input',validateBorrowerEmail);
    emailInput?.addEventListener('blur',validateBorrowerEmail);
    validateBorrowerName();validateBorrowerEmail();
    updateBorrowerContact();
    autocomplete('borrow-book-search','borrow-book-suggestions',()=>BOOKS.filter(b=>status(b)==='available'),labelBook,chooseBorrow,()=>chooseBorrow(null));
    on('change-selected-book','click',()=>{chooseBorrow(null);val('borrow-book-search','');});
    f.addEventListener('reset',()=>setTimeout(()=>{chooseBorrow(null);contactTouched=false;validateBorrowerName();validateBorrowerEmail();updateBorrowerContact();},0));
    f.addEventListener('submit',e=>{e.preventDefault();if(!selectedBorrow||status(selectedBorrow)!=='available'){toast('Select an available book','error');return;}text('modal-borrower-name',get('borrower-name'));text('modal-book-title',selectedBorrow.title);text('modal-due-date',addDays(date(),7));dialog('borrow-confirmation-modal',true);});
    for(const id of ['close-borrow-modal','cancel-borrow'])on(id,'click',()=>dialog('borrow-confirmation-modal',false));
    on('final-confirm-borrow','click',async()=>{
        validateBorrowerName();validateBorrowerEmail();
        contactTouched=true;updateBorrowerContact(true);
        if(!f.reportValidity()||!selectedBorrow||status(selectedBorrow)!=='available')return;
        const countryOption=countrySelect.selectedOptions[0],localContact=phoneInput.value;
        const internationalContact=countryOption.dataset.stripTrunk==='true'?localContact.replace(/^0/,''):localContact;
        const record={id:'TXN-'+Date.now(),bookId:selectedBorrow.id,name:get('borrower-name').trim(),email:get('borrower-email').trim(),contact:`${countryOption.dataset.dialCode}${internationalContact}`,borrowDate:date(),borrowTime:time(),dueDate:addDays(date(),7),fine:0,paid:false};
        const button=$('final-confirm-borrow');if(button)button.disabled=true;
        try{
            const response=await fetch('/api/email/borrow',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...record,bookTitle:selectedBorrow.title,contactCountry:countrySelect.value,contactNumber:localContact})});
            const result=await response.json().catch(()=>({ok:false}));
            if(!response.ok||!result.ok){toast(result.error||'Could not record the borrowing transaction','error');return;}
            state.records.push(record);save();dialog('borrow-confirmation-modal',false);f.reset();
            toast(result.email_sent?'Borrow recorded — Gmail receipt sent':'Borrow recorded; Gmail receipt could not be sent. Check the Gmail settings.',result.email_sent?'success':'error');
        }catch(error){
            console.warn('Borrow email request failed',error);toast('Could not contact the email service. Transaction was not recorded.','error');
        }finally{if(button)button.disabled=false;}
    });
    borrowSummary();const b=book(new URLSearchParams(location.search).get('book'));if(b&&status(b)==='available'){val('borrow-book-search',b.title);chooseBorrow(b);}
}
function chooseReturn(r){selectedReturn=r;show('return-record-empty',!r);show('return-record-details',!!r);val('selected-return-id',r?.id||'');val('return-payment-confirmed','');if($('return-payment-confirmed'))$('return-payment-confirmed').checked=false;if(r){const b=book(r.bookId);fillBook('return-book-',b);text('return-selected-title',b.title);badge('return-book-status',recordStatus(r));for(const [k,v] of Object.entries({'transaction-id':r.id,'borrower-name':r.name,'borrower-email':r.email,'borrower-contact':r.contact,'borrow-date':r.borrowDate,'borrow-time':r.borrowTime,'due-date':r.dueDate,'overdue-days':late(r),'total-fine':money(late(r)*5),'fine-formula':`${late(r)} × ₱5`,'status-message':late(r)?'Overdue':'Within borrowing period'}))text('return-'+k,v);show('return-no-fine',!late(r));show('return-payment-section',!!late(r));badge('return-payment-status','unpaid');}returnReady();}
function returnReady(){if($('confirm-return-button'))$('confirm-return-button').disabled=!selectedReturn||state.stack.length>=15||(late(selectedReturn)>0&&!$('return-payment-confirmed')?.checked);}
function initReturn(){
    if(!$('return-book-search'))return;
    autocomplete('return-book-search','return-book-suggestions',()=>state.records.filter(r=>!r.returnDate),r=>`${book(r.bookId).title} · ${r.name} · ${r.id}`,chooseReturn,()=>chooseReturn(null));
    on('return-payment-confirmed','change',()=>{badge('return-payment-status',$('return-payment-confirmed').checked?'paid':'unpaid');returnReady();});
    on('cancel-return-button','click',()=>{chooseReturn(null);val('return-book-search','');});
    on('confirm-return-button','click',()=>{if(!selectedReturn)return;text('modal-return-book',book(selectedReturn.bookId).title);text('modal-return-borrower',selectedReturn.name);text('modal-return-fine',money(late(selectedReturn)*DAILY_FINE));text('modal-return-payment',late(selectedReturn)?'Paid':'Not required');dialog('return-confirmation-modal',true);});
    for(const id of ['close-return-modal','cancel-return-modal'])on(id,'click',()=>dialog('return-confirmation-modal',false));
    on('final-confirm-return','click',async()=>{
        const record=selectedReturn;
        if(!record||record.returnDate||(late(record)&&!$('return-payment-confirmed')?.checked)||state.stack.length>=MAX_CAPACITY||state.stack.includes(record.bookId)){
            toast('Return cannot be completed','error');return;
        }
        const returnDate=date(),returnTime=time(),fine=late(record)*DAILY_FINE;
        const returnedRecord={...record,returnDate,returnTime,fine,paid:fine>0,bookTitle:book(record.bookId).title};
        const button=$('final-confirm-return');if(button)button.disabled=true;
        try{
            const response=await fetch('/api/email/return',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(returnedRecord)});
            const result=await response.json().catch(()=>({ok:false}));
            if(!response.ok||!result.ok){toast('Could not record the book return','error');return;}
            Object.assign(record,{returnDate,returnTime,fine,paid:fine>0});
            push(record.bookId);save();chooseReturn(null);val('return-book-search','');dialog('return-confirmation-modal',false);
            toast(result.email_sent?'Return recorded — confirmation email sent':'Return recorded; confirmation email could not be sent.',result.email_sent?'success':'error');
        }catch(error){
            console.warn('Return confirmation email request failed',error);toast('Could not contact the return email service. Return was not recorded.','error');
        }finally{if(button)button.disabled=false;returnReady();}
    });
    text('actual-return-date',date());text('actual-return-time',time());
    const record=active(new URLSearchParams(location.search).get('book'));if(record){val('return-book-search',book(record.bookId).title);chooseReturn(record);}
}
function stackView(id,highlight){const host=$(id);if(!host)return;host.replaceChildren();[...state.stack].reverse().forEach((bid,i)=>{const el=document.createElement('div');el.className='stack-book '+(i===0?'stack-book-top ':'')+(bid===highlight?'highlighted':'');el.textContent=`${i+1}. ${book(bid).title}${i===0?' — TOP':''}`;host.append(el);});if(!state.stack.length)host.textContent='Stack is empty';}
function capacity(){
    const n=state.stack.length,p=Math.round(n/MAX_CAPACITY*100),status=n===MAX_CAPACITY?'full':n===0?'empty':'available';
    for(const prefix of ['stack','return-stack']){
        text(prefix+'-size',n);text(prefix+'-percentage',p+'%');text(prefix+'-remaining',MAX_CAPACITY-n);badge(prefix+'-status',status);
        if($(prefix+'-progress-fill'))$(prefix+'-progress-fill').style.width=p+'%';
        $(prefix+'-progress')?.setAttribute('aria-valuenow',n);
    }
    text('stack-current-size',n);text('remaining-stack-slots',MAX_CAPACITY-n);text('stack-operation-size',n);
    text('stack-page-size',n);text('stack-page-capacity',MAX_CAPACITY);text('stack-page-remaining',MAX_CAPACITY-n);text('stack-page-status',cap(status));
    text('stack-capacity-current',n);text('stack-capacity-percentage',p+'%');text('stack-capacity-remaining',MAX_CAPACITY-n);badge('stack-capacity-status',status);
    if($('stack-capacity-fill'))$('stack-capacity-fill').style.width=p+'%';$('stack-capacity-progress')?.setAttribute('aria-valuenow',n);
    text('process-stack-count',n);text('process-shelved-today',state.records.filter(r=>r.shelvedDate===date()).length);text('process-remaining-slots',MAX_CAPACITY-n);
    text('process-capacity-size',n);text('process-capacity-percentage',p+'%');text('process-capacity-remaining',MAX_CAPACITY-n);badge('process-stack-status',status);
    if($('process-capacity-fill'))$('process-capacity-fill').style.width=p+'%';$('process-capacity-progress')?.setAttribute('aria-valuenow',n);
    show('return-stack-full',n===MAX_CAPACITY);
    if($('peek-stack-button'))$('peek-stack-button').disabled=n===0;
    for(const id of ['dashboard-stack','return-stack-preview','visual-stack-books','stack-books','stack-visual-books','process-stack-preview'])stackView(id);
    returnReady();
}
function processChecklistComplete(){
    const checks=['process-verify-book','process-check-condition','process-confirm-shelf'].map($).filter(Boolean);
    return checks.length===0||checks.every(check=>check.checked);
}
function processTop(){
    const id=peek(),b=book(id),r=state.records.find(record=>record.bookId===id&&record.returnDate&&!record.shelvedDate);
    show('process-underflow-warning',state.stack.length===0);show('process-book-details',!!b);show('process-empty-state',!b);
    if(b){
        fillBook('process-book-',b);text('process-shelf-location',b.shelf);text('process-shelf-category',b.category);text('process-shelf-call',b.call);
        text('process-transaction-id',r?.id||'—');text('process-borrower-name',r?.name||'—');text('process-return-date',r?.returnDate||'—');text('process-return-time',r?.returnTime||'—');
        const fine=r?(Number(r.fine)||0):0;text('process-book-fine',money(fine));badge('process-payment-status',r?.paid?'paid':fine?'unpaid':'not-required');
        val('process-date',date());val('process-time',time());
    }
    for(const buttonId of ['confirm-process-button','confirm-pop-button','process-book-button'])if($(buttonId))$(buttonId).disabled=!b||!processChecklistComplete();
}
function completePop(){
    const id=peek();
    if(!id){toast('Stack underflow','error');return false;}
    if(!processChecklistComplete()){toast('Complete the reshelving checklist first','error');return false;}
    const r=state.records.find(record=>record.bookId===id&&record.returnDate&&!record.shelvedDate);
    if(!r){toast('Return record not found for the top book','error');return false;}
    pop();r.shelvedDate=date();r.shelvedTime=time();
    for(const checkId of ['process-verify-book','process-check-condition','process-confirm-shelf'])if($(checkId))$(checkId).checked=false;
    save();toast('POP successful — book reshelved');return true;
}
function showPeekResult(){
    const id=peek(),b=book(id),r=state.records.find(record=>record.bookId===id&&record.returnDate&&!record.shelvedDate);
    if(!b){show('peek-result-card',false);toast('Stack is empty','info');return;}
    text('peek-book-title',b.title);text('peek-book-number',b.id);text('peek-book-category',b.category);text('peek-book-call',b.call);text('peek-book-shelf',b.shelf);
    text('peek-book-date',r?.returnDate||'—');text('peek-book-time',r?.returnTime||'—');show('peek-result-card',true);icons();
}
function showStackSearchResult(b){
    const index=state.stack.indexOf(b.id);
    if(index<0){show('stack-search-result',false);show('stack-search-not-found',true);return;}
    const position=state.stack.length-index;
    text('stack-result-title',b.title);text('stack-result-call',b.call);text('stack-result-category',b.category);text('stack-result-position',position);text('stack-result-above',position-1);
    show('stack-search-result',true);show('stack-search-not-found',false);stackView('visual-stack-books',b.id);icons();
}
function initStack(){
    on('peek-stack-button','click',showPeekResult);on('close-peek-result','click',()=>show('peek-result-card',false));
    const searchChanged=()=>{
        const query=get('stack-search-input').trim();show('stack-search-result',false);
        const hasMatch=query&&state.stack.map(book).filter(Boolean).some(b=>matches(query,labelBook(b)));
        show('stack-search-not-found',!!query&&!hasMatch);
    };
    autocomplete('stack-search-input','stack-search-suggestions',()=>state.stack.map(book).filter(Boolean),labelBook,showStackSearchResult,searchChanged);
    autocomplete('stack-search','stack-search-suggestions',()=>state.stack.map(book).filter(Boolean),labelBook,showStackSearchResult,()=>{});
    on('clear-stack-search','click',()=>{val('stack-search-input','');val('stack-search','');show('stack-search-result',false);show('stack-search-not-found',false);stackView('visual-stack-books');});
    for(const checkId of ['process-verify-book','process-check-condition','process-confirm-shelf'])on(checkId,'change',processTop);
    on('reset-process-checklist','click',()=>{for(const checkId of ['process-verify-book','process-check-condition','process-confirm-shelf'])if($(checkId))$(checkId).checked=false;processTop();});
    for(const id of ['confirm-process-button','confirm-pop-button','process-book-button'])on(id,'click',()=>{
        if(!peek()||!processChecklistComplete()){toast('Complete the reshelving checklist first','error');return;}
        const b=book(peek());text('modal-process-title',b.title);text('modal-process-call',b.call);text('modal-process-shelf',b.shelf);
        const d=$('process-confirmation-modal')||$('pop-confirmation-modal');if(d)d.showModal();else if(confirm('Confirm physical reshelving of the top book?'))completePop();
    });
    for(const id of ['close-process-modal','cancel-process-modal'])on(id,'click',()=>dialog('process-confirmation-modal',false));
    for(const id of ['final-confirm-process','final-confirm-pop'])on(id,'click',()=>{if(completePop()){dialog('process-confirmation-modal',false);dialog('pop-confirmation-modal',false);}});
}
const categoryClass=b=>['Filipiniana','General Reference','General Circulation (Non-Fiction)','Fiction & Literature','Children & Young Adult','Periodicals','Special Collections'].indexOf(b.category);
const categoryKeys=['filipiniana','reference','nonfiction','fiction','children','periodicals','special'];
let historyPage=1;
let catalogPage=1, catalogView='grid',catalogQuery='';
function cell(tr,v){const td=document.createElement('td');td.textContent=v;tr.append(td);return td;}
function action(td,label,fn){const b=document.createElement('button');b.type='button';b.className='btn btn-outline';b.textContent=label;b.onclick=fn;td.append(b);}
function catalogDetail(b){const s=status(b),r=active(b.id)||state.records.find(r=>r.bookId===b.id&&!r.shelvedDate);for(const [k,v] of Object.entries({number:b.id,title:b.title,category:b.category,'book-id':b.id,'full-title':b.title,'full-category':b.category,call:b.call,shelf:b.shelf,'shelf-category':b.category,'borrow-date':r?.borrowDate||'—','due-date':r?.dueDate||'—','overdue-days':r?late(r):0,'return-date':r?.returnDate||'—','stack-position':state.stack.length-state.stack.indexOf(b.id)}))text('catalog-detail-'+k,v);badge('catalog-detail-status',s);text('catalog-availability-message',s==='available'?'Available for borrowing':s==='returned'?'Awaiting reshelving':'Currently borrowed');show('catalog-borrowing-details',['borrowed','overdue'].includes(s));show('catalog-returned-details',s==='returned');for(const [id,visible] of [['catalog-borrow-action',s==='available'],['catalog-return-action',['borrowed','overdue'].includes(s)],['catalog-stack-action',s==='returned']]){show(id,visible);if($(id)){const u=new URL($(id).href);u.searchParams.set('book',b.id);$(id).href=u.href;}}dialog('catalog-details-modal',true);}
function renderCatalog(){if(!$('catalog-book-grid'))return;const cat=get('catalog-category-filter'),st=get('catalog-status-filter'),shelf=get('catalog-shelf-filter');let rows=BOOKS.filter(b=>(!cat||cat==='all'||b.category===cat)&&(!st||st==='all'||status(b)===st)&&(!shelf||shelf==='all'||b.shelf===shelf)&&matches(catalogQuery,labelBook(b),b));const sort=get('catalog-sort-filter');const field={'title-asc':'title','title-desc':'title','category':'category','call-number':'call','shelf':'shelf'}[sort]||'id';rows.sort((a,b)=>sort==='availability'?Number(status(b)==='available')-Number(status(a)==='available'):a[field].localeCompare(b[field],undefined,{numeric:true})*(sort==='title-desc'?-1:1));const size=Number(get('catalog-page-size'))||12;catalogPage=Math.min(catalogPage,Math.max(1,Math.ceil(rows.length/size)));const start=(catalogPage-1)*size,items=rows.slice(start,start+size);text('catalog-result-count',rows.length);text('catalog-page-start',rows.length?start+1:0);text('catalog-page-end',start+items.length);text('catalog-page-total',rows.length);text('catalog-current-page',catalogPage);show('catalog-pagination',!!rows.length);show('catalog-empty-state',!rows.length);show('catalog-book-grid',catalogView==='grid');show('catalog-list-view',catalogView==='list');$('catalog-prev-page').disabled=catalogPage===1;$('catalog-next-page').disabled=start+size>=rows.length;const grid=$('catalog-book-grid'),body=$('catalog-table-body');grid.replaceChildren();body.replaceChildren();for(const b of items){const s=status(b),fragment=$('catalog-book-card-template').content.cloneNode(true);const fields={'book-number':b.id,title:b.title,category:b.category,'call-number':b.call,shelf:b.shelf,status:cap(s)};fragment.querySelectorAll('[data-field]').forEach(e=>{e.textContent=fields[e.dataset.field];if(e.dataset.field==='status')e.classList.add('status-'+s);});const key=categoryKeys[categoryClass(b)];if(key)fragment.querySelector('.catalog-book-cover').classList.add('category-'+key);fragment.querySelector('.catalog-detail-button').onclick=()=>catalogDetail(b);grid.append(fragment);const tr=document.createElement('tr');[b.id,b.title,b.category,b.call,b.shelf,cap(s)].forEach(v=>cell(tr,v));action(cell(tr,''),'View Details',()=>catalogDetail(b));body.append(tr);}icons();}
function initCatalog(){if(!$('catalog-book-grid'))return;for(const s of [...new Set(BOOKS.map(b=>b.shelf))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}))){$('catalog-shelf-filter').add(new Option(s,s));}const refresh=()=>{catalogPage=1;renderCatalog();};autocomplete('catalog-search-input','catalog-search-suggestions',()=>BOOKS,labelBook,b=>{catalogQuery=b.id;refresh();},()=>{catalogQuery=get('catalog-search-input');refresh();});for(const id of ['catalog-category-filter','catalog-status-filter','catalog-shelf-filter','catalog-sort-filter','catalog-page-size'])on(id,'change',refresh);on('apply-catalog-filters','click',refresh);const reset=()=>{catalogQuery='';val('catalog-search-input','');for(const id of ['catalog-category-filter','catalog-status-filter','catalog-shelf-filter'])val(id,'all');val('catalog-sort-filter','book-number');refresh();};on('reset-catalog-filters','click',reset);on('catalog-clear-search','click',reset);document.querySelectorAll('[data-catalog-category]').forEach(e=>e.onclick=()=>{val('catalog-category-filter',e.dataset.catalogCategory);document.querySelectorAll('[data-catalog-category]').forEach(x=>x.classList.toggle('active',x===e));refresh();});for(const v of ['grid','list'])on('catalog-'+v+'-view-button','click',()=>{catalogView=v;for(const x of ['grid','list']){const b=$('catalog-'+x+'-view-button');b.classList.toggle('active',x===v);b.setAttribute('aria-pressed',x===v);}renderCatalog();});on('catalog-prev-page','click',()=>{catalogPage--;renderCatalog();});on('catalog-next-page','click',()=>{catalogPage++;renderCatalog();});for(const id of ['close-catalog-modal','close-catalog-details'])on(id,'click',()=>dialog('catalog-details-modal',false));}
function historyDetail(r){
    const b=book(r.bookId), fine=r.returnDate?r.fine:late(r)*DAILY_FINE;
    const fields={'transaction-id':r.id,'book-title':b.title,'book-number':b.id,'book-category':b.category,'book-call':b.call,'book-shelf':b.shelf,'borrower-name':r.name,'borrower-email':r.email,'borrower-contact':r.contact,'borrow-date':r.borrowDate,'borrow-time':r.borrowTime,'due-date':r.dueDate,'return-date':r.returnDate,'return-time':r.returnTime,'shelved-date':r.shelvedDate,'shelved-time':r.shelvedTime,'overdue-days':late(r),'total-fine':money(fine),'amount-paid':money(r.paid?fine:0),'outstanding-balance':money(r.paid?0:fine),'payment-method':r.paid?'Cash':'—','payment-date':r.paid?r.returnDate:'—'};
    for(const [k,v] of Object.entries(fields))text('detail-'+k,v??'—');
    badge('detail-transaction-status',recordStatus(r));
    badge('detail-payment-status',r.paid?'paid':fine?'unpaid':'not-required');
    if(!fine)text('detail-payment-status','Not Required');
    const timeline=$('detail-transaction-timeline');
    if(timeline){timeline.replaceChildren();for(const [label,d,t] of [['Borrowed',r.borrowDate,r.borrowTime],['Returned',r.returnDate,r.returnTime],['Shelved',r.shelvedDate,r.shelvedTime]]){if(!d)continue;const el=document.createElement('div');el.className='timeline-item';const h=document.createElement('h4');h.textContent=label;const p=document.createElement('p');p.textContent=d+' '+(t||'');el.append(h,p);timeline.append(el);}}
    dialog('transaction-details-modal',true);
}
function historyFine(record){return record.returnDate?(Number(record.fine)||0):late(record)*DAILY_FINE;}
function updateHistoryStats(){
    const activeRecords=state.records.filter(record=>!record.returnDate),completed=state.records.filter(record=>!!record.shelvedDate);
    const overdue=activeRecords.filter(record=>late(record)>0);
    const outstanding=state.records.filter(record=>!record.paid).reduce((sum,record)=>sum+(record.returnDate?(Number(record.fine)||0):late(record)*DAILY_FINE),0);
    const collected=state.records.filter(record=>record.paid).reduce((sum,record)=>sum+(Number(record.fine)||0),0);
    for(const [id,value] of Object.entries({'history-total-transactions':state.records.length,'history-active-borrowed':activeRecords.length,'history-overdue-count':overdue.length,'history-completed-count':completed.length,'history-outstanding-fines':money(outstanding),'history-collected-fines':money(collected)}))text(id,value);
}
function renderHistory(){
    const host=$('history-table-body')||$('history-body');if(!host)return;
    updateHistoryStats();
    const q=get('history-search-input')||get('history-search'),statusFilter=get('history-status-filter')||'all',paymentFilter=get('history-payment-filter')||'all';
    const from=get('history-date-from'),to=get('history-date-to'),invalidDate=!!(from&&to&&from>to);
    show('history-date-error',invalidDate);
    if(invalidDate){host.replaceChildren();text('history-result-count',0);show('history-table-wrapper',false);show('history-empty-state',false);show('history-pagination',false);return;}
    let rows=state.records.filter(record=>{
        const fine=historyFine(record),paymentStatus=record.paid?'paid':fine?'unpaid':'not-required',bookRecord=book(record.bookId);
        return (statusFilter==='all'||recordStatus(record)===statusFilter)
            &&(paymentFilter==='all'||paymentStatus===paymentFilter)
            &&(!from||record.borrowDate>=from)&&(!to||record.borrowDate<=to)
            &&matches(q,`${record.id} ${record.name} ${bookRecord.title} ${bookRecord.call}`);
    });
    const sort=get('history-sort-filter')||'newest',fineOf=record=>historyFine(record);
    rows.sort((a,b)=>{
        if(sort==='oldest')return (a.borrowDate||'').localeCompare(b.borrowDate||'')||a.id.localeCompare(b.id);
        if(sort==='due-date')return (a.dueDate||'').localeCompare(b.dueDate||'')||a.id.localeCompare(b.id);
        if(sort==='highest-fine')return fineOf(b)-fineOf(a)||(b.borrowDate||'').localeCompare(a.borrowDate||'');
        if(sort==='borrower-name')return a.name.localeCompare(b.name)||a.id.localeCompare(b.id);
        if(sort==='book-title')return book(a.bookId).title.localeCompare(book(b.bookId).title)||a.id.localeCompare(b.id);
        return (b.borrowDate||'').localeCompare(a.borrowDate||'')||b.id.localeCompare(a.id);
    });
    const pageSize=Number(get('history-page-size'))||10,totalPages=Math.max(1,Math.ceil(rows.length/pageSize));
    historyPage=Math.min(Math.max(1,historyPage),totalPages);
    const start=(historyPage-1)*pageSize,pageRows=rows.slice(start,start+pageSize);
    host.replaceChildren();
    for(const record of pageRows){
        const tr=document.createElement('tr'),fine=fineOf(record),bookRecord=book(record.bookId);
        [record.id,bookRecord.title,record.name,record.borrowDate,record.dueDate,record.returnDate||'—'].forEach(value=>cell(tr,value));
        const status=recordStatus(record),tag=document.createElement('span');tag.className='status-badge status-'+status;tag.textContent=cap(status);cell(tr,'').append(tag);
        cell(tr,money(fine));cell(tr,record.paid?'Paid':fine?'Unpaid':'Not Required');
        action(cell(tr,''),'View Details',()=>historyDetail(record));host.append(tr);
    }
    text('history-result-count',rows.length);text('history-page-start',rows.length?start+1:0);text('history-page-end',start+pageRows.length);text('history-page-total',rows.length);text('history-current-page',historyPage);
    show('history-empty-state',!rows.length);show('history-table-wrapper',!!rows.length);show('history-pagination',rows.length>pageSize);
    if($('history-prev-page'))$('history-prev-page').disabled=historyPage<=1;
    if($('history-next-page'))$('history-next-page').disabled=historyPage>=totalPages;
}
function initHistory(){
    const refresh=()=>{historyPage=1;renderHistory();};
    autocomplete('history-search-input','history-search-suggestions',()=>state.records,record=>`${record.id} · ${record.name} · ${book(record.bookId).title}`,record=>{val('history-search-input',record.id);refresh();},refresh);
    on('history-search','input',refresh);
    for(const id of ['history-status-filter','history-payment-filter','history-date-from','history-date-to','history-sort-filter','history-page-size'])on(id,'change',refresh);
    on('apply-history-filters','click',refresh);
    on('reset-history-filters','click',()=>{
        val('history-search-input','');val('history-search','');val('history-status-filter','all');val('history-payment-filter','all');
        val('history-date-from','');val('history-date-to','');val('history-sort-filter','newest');val('history-page-size','10');historyPage=1;renderHistory();
    });
    on('history-prev-page','click',()=>{historyPage--;renderHistory();});on('history-next-page','click',()=>{historyPage++;renderHistory();});
    const status=new URLSearchParams(location.search).get('status');if(status)val('history-status-filter',status);
    for(const id of ['close-transaction-modal','close-transaction-details'])on(id,'click',()=>dialog('transaction-details-modal',false));
}
function render(){const counts={available:0,borrowed:0,overdue:0,returned:0};BOOKS.forEach(b=>counts[status(b)]++);const borrowed=counts.borrowed+counts.overdue;text('overdue-badge',counts.overdue+' Overdue');const outstanding=state.records.filter(r=>!r.returnDate).reduce((n,r)=>n+late(r)*5,0),collected=state.records.filter(r=>r.paid).reduce((n,r)=>n+r.fine,0);for(const [id,v] of Object.entries({'total-books-count':BOOKS.length,'available-books-count':counts.available,'borrowed-books-count':borrowed,'returned-stack-count':counts.returned,'overdue-books-count':counts.overdue,'shelved-today-count':state.records.filter(r=>r.shelvedDate===date()).length,'outstanding-fines':money(outstanding),'collected-fines':money(collected),'overdue-total-fine':money(outstanding),'catalog-total-books':BOOKS.length,'catalog-available-books':counts.available,'catalog-borrowed-books':borrowed,'catalog-returned-books':counts.returned,'catalog-overdue-books':counts.overdue,'catalog-category-count':new Set(BOOKS.map(b=>b.category)).size,'category-count-all':BOOKS.length+' Books'}))text(id,v);categoryKeys.forEach((k,i)=>text('category-count-'+k,BOOKS.filter(b=>categoryClass(b)===i).length+' Books'));const overdue=$('dashboard-overdue-list');if(overdue){overdue.replaceChildren();for(const r of state.records.filter(r=>!r.returnDate&&late(r))){const el=document.createElement('div');el.className='overdue-item';el.textContent=`${book(r.bookId).title} — ${r.name} — ${late(r)} days — ${money(late(r)*5)}`;overdue.append(el);}if(!overdue.children.length)overdue.textContent='No overdue books';}const recent=$('recent-transactions-body');if(recent){recent.replaceChildren();for(const r of state.records.slice(-5).reverse()){const tr=document.createElement('tr');[r.id,book(r.bookId).title,r.name,r.returnDate||r.borrowDate,cap(recordStatus(r))].forEach(v=>cell(tr,v));recent.append(tr);}}capacity();processTop();renderCatalog();renderHistory();icons();}
function init(){initAppearance();initBorrow();initReturn();initStack();initCatalog();initHistory();render();syncEmailRecords().catch(e=>console.warn('Could not sync email reminders',e));}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();

