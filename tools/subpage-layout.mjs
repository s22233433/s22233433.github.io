// Load after the page-specific rules. Only real alternate URLs appear in the picker.
export const subpageAssets = '<link rel="stylesheet" href="/web-assets/subpage.css">\n  <script src="/web-assets/subpage-nav.js" defer></script>';
export function serviceHeading(escaped) {
  const parts = escaped.split(/\s*[|｜]\s*/);
  if (parts.length !== 2 || !parts.every(Boolean)) return escaped;
  return parts[0]+' <span class="sub-title">'+parts[1]+'</span>';
}

export function languageNav(locale, targets, url){
  const names = {'zh-Hant':'繁中', 'zh-Hans':'简中', en:'EN', ja:'日本語'};
  const labels = {'zh-Hant':'切換語言', 'zh-Hans':'切换语言', en:'Change language', ja:'言語を変更'};
  const links=targets.map(t=>`<a href="${url(t)}" lang="${t.htmlLang}" data-lang-link="${t.key}"${t.key===locale.key?' aria-current="true"':''}>${names[t.key]}</a>`);
  return `<nav class="language-links" aria-label="${labels[locale.key]}">${links.join(' ')}</nav>`;
}
