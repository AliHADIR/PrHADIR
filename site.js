document.documentElement.classList.add('js');

const navigation = document.querySelector('#navigation');
const menu = document.querySelector('#menu');
const languageButton = document.querySelector('#language');
const languageCode = document.querySelector('#language-code');
const search = document.querySelector('#search');
const year = document.querySelector('#year');
const papers = [...document.querySelectorAll('.papers li')];
const empty = document.querySelector('#empty');
const results = document.querySelector('#results');
const translations = [
  ['data-fr', 'textContent'],
  ['data-fr-placeholder', 'placeholder'],
  ['data-fr-aria-label', 'aria-label'],
  ['data-fr-alt', 'alt'],
].flatMap(([marker, target]) => [...document.querySelectorAll(`[${marker}]`)].map(element => ({
  element, target, fr: element.getAttribute(marker),
  en: target === 'textContent' ? element.textContent : element.getAttribute(target),
})));

function filterPapers() {
  const terms = search.value.toLocaleLowerCase().trim().split(/\s+/);
  const count = papers.filter(paper => {
    const text = paper.textContent.toLocaleLowerCase();
    const visible = (!year.value || paper.dataset.year === year.value)
      && terms.every(term => text.includes(term));
    paper.hidden = !visible;
    return visible;
  }).length;
  empty.hidden = count > 0;
  results.textContent = document.documentElement.lang === 'fr'
    ? `Publications trouvées : ${count}.`
    : `Matching publications: ${count}.`;
}

function setLanguage(language) {
  const french = language === 'fr';
  document.documentElement.lang = language;
  document.title = french ? 'Abdelali Hadir · Site académique' : 'Abdelali Hadir · Academic Website';
  translations.forEach(({ element, target, fr, en }) => {
    const value = french ? fr : en;
    if (target === 'textContent') element.textContent = value;
    else element.setAttribute(target, value);
  });
  languageCode.textContent = french ? 'EN' : 'FR';
  languageButton.setAttribute('aria-label', french ? 'View the site in English' : 'Voir le site en français');
  filterPapers();
}

function toggleMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
search.addEventListener('input', filterPapers);
year.addEventListener('change', filterPapers);
document.querySelector('.filters').hidden = false;
languageButton.addEventListener('click', () => {
  const next = document.documentElement.lang === 'en' ? 'fr' : 'en';
  setLanguage(next);
  try { localStorage.setItem('hadir-language', next); } catch {}
});
try {
  if (localStorage.getItem('hadir-language') === 'fr') setLanguage('fr');
} catch {}
