import {UI, DEFAULT_LANG, type Lang} from '@site/src/i18n/ui';

const KEY = 'lang';

export function getLang(): Lang {
  if (typeof window === 'undefined') {
    return DEFAULT_LANG;
  }
  const stored = window.localStorage.getItem(KEY);
  return stored === 'en' || stored === 'zh' ? stored : DEFAULT_LANG;
}

/**
 * 按语言替换页面上所有带 data-i18n* 标记的文本。
 * 文案来源：src/i18n/ui.ts（界面文案）+ content/README.md frontmatter（首页双语字段）。
 */
export function applyLang(lang: Lang): void {
  if (typeof document === 'undefined') {
    return;
  }
  const dict = UI[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (key && dict[key] != null) {
      el.textContent = dict[key];
    }
  });

  // 首页 hero 这类来自 frontmatter 的双语字段
  document
    .querySelectorAll<HTMLElement>('[data-i18n-zh],[data-i18n-en]')
    .forEach((el) => {
      const value =
        el.getAttribute(`data-i18n-${lang}`) || el.getAttribute('data-i18n-zh');
      if (value != null) {
        el.textContent = value;
      }
    });

  document
    .querySelectorAll<HTMLElement>('[data-i18n-placeholder]')
    .forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (key && dict[key] != null) {
        (el as HTMLInputElement).placeholder = dict[key];
      }
    });

  document.querySelectorAll<HTMLElement>('[data-lang-btn]').forEach((btn) => {
    btn.dataset.active = btn.dataset.langBtn === lang ? 'true' : 'false';
  });
}

export function setLang(lang: Lang): void {
  window.localStorage.setItem(KEY, lang);
  applyLang(lang);
}
