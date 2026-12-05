(() => {
  const storageKey = 'packdocfit-official-preferences';
  const documentRoot = document.documentElement;
  let preferences = {};
  try { preferences = JSON.parse(localStorage.getItem(storageKey)) || {}; } catch {}
  const match = new URLSearchParams(location.search).get('lang');
  let language = ['ko', 'en'].includes(match) ? match : preferences.language;
  let theme = preferences.theme;
  if (!['ko', 'en'].includes(language)) language = navigator.language.startsWith('ko') ? 'ko' : 'en';
  if (!['system', 'light', 'dark'].includes(theme)) theme = 'system';

  function render() {
    documentRoot.lang = language;
    document.title = documentRoot.dataset[language === 'ko' ? 'titleKo' : 'titleEn'];
    documentRoot.dataset.theme = theme;
    document.querySelectorAll('[data-language-content]').forEach(element => {
      element.hidden = element.dataset.languageContent !== language;
    });
    document.querySelectorAll('[data-select-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.selectLanguage === language));
    });
    const select = document.querySelector('#site-theme');
    select.value = theme;
    select.setAttribute('aria-label', language === 'ko' ? '페이지 테마' : 'Page theme');
    const options = language === 'ko' ? ['시스템', '라이트', '다크'] : ['System', 'Light', 'Dark'];
    Array.from(select.options).forEach((option, index) => { option.textContent = options[index]; });
    document.querySelectorAll('[data-alt-ko]').forEach(element => {
      element.alt = element.dataset[language === 'ko' ? 'altKo' : 'altEn'];
    });
  }

  function remember() {
    try { localStorage.setItem(storageKey, JSON.stringify({language, theme})); } catch {}
  }

  document.querySelectorAll('[data-select-language]').forEach(button => {
    button.addEventListener('click', () => {
      language = button.dataset.selectLanguage;
      if (new URLSearchParams(location.search).has('lang')) {
        const url = new URL(location.href);
        url.searchParams.set('lang', language);
        history.replaceState(null, '', url);
      }
      remember();
      render();
    });
  });
  document.querySelector('#site-theme').addEventListener('change', event => {
    theme = event.target.value;
    remember();
    render();
  });
  if (['ko', 'en'].includes(match)) remember();
  render();
})();
