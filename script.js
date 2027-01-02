'use strict';

const contactEmail = 'shahrukh.edu22@gmail.com';
const projects = {
  "web": {
    "problem": "My degree, technical projects and business experience were spread across several documents. I needed a single place where someone could explore all three.",
    "solution": "I organized the material on one responsive page with skill filters, keyboard-accessible dialogs, semester GPA batteries and a validated email form.",
    "detail": "I provided the content, requirements and design direction for this final-term project. I built the site with AI assistance.",
    "live": "https://shahrukhsheikh303.github.io/portfolio/",
    "repo": "https://github.com/Shahrukhsheikh303/portfolio"
  },
  "ocr": {
    "problem": "Retyping a printed document is slow, especially when the reader also needs a translation.",
    "solution": "The Flask app reads English or Urdu text from an image using EasyOCR. It translates the result into Urdu, Arabic or French and offers a text file for download.",
    "detail": "I prepared the slides and presentation materials for our two-person diploma thesis in 2026. We earned an A+. Accuracy on clear text was 75–85%. Handwriting and low-quality images were harder to read.",
    "access": "The application runs locally. There’s no public demo or repository listed."
  },
  "cnn": {
    "problem": "For a diploma exercise, I wanted to test how well a model could distinguish two labeled groups of chest X-rays on previously unseen images.",
    "solution": "The model used three convolutional layers and was trained on 5,216 images from a public Kaggle dataset, using dropout to reduce overfitting.",
    "detail": "The model reached about 94% training accuracy and 86% accuracy on 624 test images. This was a learning exercise and has no clinical use.",
    "access": "The model runs locally. There’s no public demo or repository listed."
  },
  "sst": {
    "problem": "At the end of each trading day, we needed to reconcile incoming stock with wholesale dispatches, counter sales and the batteries left on hand.",
    "solution": "A connected Excel workbook tracks arrivals, inventory, wholesale and retail sales, cash, and warranty claims in a single daily record.",
    "detail": "I defined the workflow, rules and report layouts, and I enter and check the daily figures. The workbook was built with AI assistance to my specifications.",
    "access": "This is a private business system. The workbook and financial records are confidential."
  }
};

const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));

// Responsive navigation
const menu = one('.menu');
const nav = one('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (open) nav.querySelector('a').focus();
});
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!one('header').contains(e.target)) setMenu(false);
});
const sections = all('main > section');
const navLinks = all('nav a, .actions a');
function markSection() {
  let current = sections[0];
  const marker = one('header').offsetHeight + 70;
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= marker) current = section;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = sections[sections.length - 1];
  }
  navLinks.forEach(link => {
    if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, {passive:true});
window.addEventListener('resize', () => {
  if (window.innerWidth > 1120) setMenu(false);
  markSection();
});
markSection();

const theme = one('.theme');
function setTheme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', String(dark));
  one('meta[name="theme-color"]').content = dark ? '#111c31' : '#faf8f3';
}
try { setTheme(localStorage.getItem('sr-theme') === 'dark'); } catch { setTheme(false); }
theme.addEventListener('click', () => {
  const dark = !document.documentElement.classList.contains('dark');
  setTheme(dark);
  try { localStorage.setItem('sr-theme', dark ? 'dark' : 'light'); } catch { /* Session only */ }
});

// Match each button to the skills listed on the project cards.
const filters = all('.filters button');
const cards = all('.projects article');
filters.forEach(button => button.addEventListener('click', () => {
  const skill = button.textContent.trim();
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let count = 0;
  cards.forEach(card => {
    card.hidden = skill !== 'All' && !card.dataset.skills.split(',').includes(skill);
    if (!card.hidden) count++;
  });
  one('#count').textContent = count + (count === 1 ? ' project' : ' projects') + ' shown.';
  try { localStorage.setItem('sr-filter', skill); } catch { /* Storage is optional */ }
  markSection();
}));
try {
  const saved = localStorage.getItem('sr-filter');
  filters.find(button => button.textContent.trim() === saved)?.click();
} catch { /* Start on All */ }

// Native dialogs contain keyboard focus and support Escape.
const modal = one('dialog');
let opener;
cards.forEach(card => {
  const button = card.querySelector('.study');
  button.addEventListener('click', () => {
    opener = button;
    const project = projects[card.dataset.id];
    one('#case-title').textContent = card.querySelector('h3').textContent;
    one('#problem').textContent = project.problem;
    one('#solution').textContent = project.solution;
    one('#detail-title').textContent = card.dataset.id === 'cnn' ? 'Results' : 'My role';
    one('#detail').textContent = project.detail;
    one('#access').hidden = !project.access;
    one('#access').textContent = project.access || '';
    one('#live').hidden = !project.live;
    one('#repo').hidden = !project.repo;
    one('#ask').hidden = Boolean(project.live);
    if (project.live) one('#live').href = project.live;
    if (project.repo) one('#repo').href = project.repo;
    modal.showModal();
    modal.scrollTop = 0;
  });
});
one('.close').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
modal.addEventListener('close', () => opener?.focus({preventScroll:true}));
one('#ask').addEventListener('click', () => {
  modal.close();
  opener = null;
  if (!one('#message').value) {
    one('#message').value = 'Hi Shah Rukh, I’d like to learn more about ' + one('#case-title').textContent + '.';
    one('#message').dispatchEvent(new Event('input'));
  }
  one('#sender').focus({preventScroll:true});
});

one('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(contactEmail);
    one('#copied').textContent = 'Address copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(one('#email'));
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    one('#copied').textContent = 'Address selected. Use Copy to save it.';
  }
});

// Frontend only. Never claim an email was sent by the browser.
const form = one('form');
const fields = all('input,textarea');
const feedback = one('#feedback');
function validate(field) {
  const value = field.value.trim();
  let error = '';
  if (field.id === 'sender' && value.length < 2) error = 'Enter at least two characters for your name.';
  if (field.id === 'reply' && (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value))) {
    error = 'Enter a valid email address, like name@example.com.';
  }
  if (field.id === 'message' && value.length < 10) error = 'Write at least 10 characters.';
  field.setAttribute('aria-invalid', String(Boolean(error)));
  one('#' + field.id + '-error').textContent = error;
  return !error;
}
// Keep unfinished messages through reloads in this tab only.
fields.forEach(field => {
  const key = 'draft-' + field.name;
  try { field.value = sessionStorage.getItem(key) || ''; } catch { /* Optional */ }
  field.addEventListener('input', () => {
    try { sessionStorage.setItem(key, field.value); } catch { /* Optional */ }
    feedback.replaceChildren();
    if (field.hasAttribute('aria-invalid')) validate(field);
  });
  field.addEventListener('blur', () => { if (field.value) validate(field); });
});
form.addEventListener('submit', e => {
  e.preventDefault();
  feedback.replaceChildren();
  const invalid = fields.filter(field => !validate(field));
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  const [name, email, message] = fields.map(field => field.value.trim());
  const body = message + '\n\n' + name + '\n' + email;
  const link = document.createElement('a');
  link.href = 'mailto:' + contactEmail + '?subject=' + encodeURIComponent('Portfolio inquiry from ' + name) + '&body=' + encodeURIComponent(body);
  link.textContent = 'Open email app to send';
  feedback.append('Success! Your message is ready. ', link);
  feedback.scrollIntoView({block:'nearest'});
});
one('form button').disabled = false;

// Animate the four semester batteries once. The printed values are always visible.
if ('IntersectionObserver' in window) {
  const grades = one('.grades');
  grades.classList.add('waiting');
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      grades.classList.remove('waiting');
      observer.disconnect();
    }
  });
  observer.observe(grades);
}
