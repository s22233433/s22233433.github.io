// Start with the server-rendered links. With JS disabled they remain a wrapping nav.
(() => {
  const bar = document.querySelector('body > header > .nav');
  const nav = bar?.querySelector('.nav-links');
  if (!nav) return;
  const language = key => ({'zh-TW':'zh-Hant','zh-CN':'zh-Hans'})[key] || key;
  const names = {'zh-Hant':'繁中','zh-Hans':'简中', en:'EN', ja:'日本語'};
  const code = language(document.documentElement.lang);
  const [menuText, langText] = {
    'zh-Hant':['選單','切換語言'], 'zh-Hans':['菜单','切换语言'],
    en:['Menu','Change language'], ja:['メニュー','言語を変更']
  }[code] || ['Menu','Language'];
  const compact = matchMedia('(max-width: 1100px)');
  const node = (tag, css, text) => {
    const item = document.createElement(tag);
    item.className = css;
    if (text) item.textContent = text;
    return item;
  };
  const toggle = node('button','sub-menu',menuText);
  toggle.type = 'button';
  nav.id = 'sub-navigation';
  toggle.setAttribute('aria-controls',nav.id);
  toggle.setAttribute('aria-expanded','false');
  const picker = node('details','sub-languages');
  const list = document.querySelector('footer .language-links');
  if (list?.children.length > 1) {
    const summary = node('summary','',names[code]);
    summary.setAttribute('aria-label',langText+' · '+names[code]);
    // If a translation bar already exists, move it rather than duplicating its links.
    list.setAttribute('aria-label',langText);
    for (const link of list.querySelectorAll('a')) {
      const locale = language(link.dataset.langLink);
      link.lang = locale;
      if (locale === code) link.setAttribute('aria-current','true');
      else link.removeAttribute('aria-current');
    }
    picker.append(summary,list);
    bar.append(picker);
  }
  bar.insertBefore(toggle,nav);
  const closeMenu = () => toggle.setAttribute('aria-expanded','false');
  const reset = () => { closeMenu(); picker.open = false; };
  toggle.addEventListener('click', () => {
    picker.open = false;
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  });
  picker.addEventListener('toggle', () => { if (picker.open) closeMenu(); });
  bar.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (picker.open) { picker.open=false; picker.querySelector('summary').focus(); }
    else if (toggle.getAttribute('aria-expanded')==='true') { closeMenu(); toggle.focus(); }
  });
  document.addEventListener('click', e => {
    if (!bar.contains(e.target) || e.target.closest('a')) reset();
    else if (!picker.contains(e.target)) picker.open = false;
  });
  document.addEventListener('focusin', e => {
    if (!bar.contains(e.target)) reset();
    else if (!picker.contains(e.target)) picker.open = false;
  });
  compact.addEventListener('change',reset);
  window.addEventListener('pageshow',reset);
  bar.classList.add('sub-ready');
})();
