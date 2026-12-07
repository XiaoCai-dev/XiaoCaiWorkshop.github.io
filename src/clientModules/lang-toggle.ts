import {applyLang, getLang, setLang} from '@site/src/i18n/apply';

const SLOT = '#lang-toggle-slot';
const MARK = 'data-lang-toggle';

/**
 * 导航栏右侧的中 / EN 开关。
 * Docusaurus 3 的 navbar 只认内置 item 类型，所以用 type: 'html' 占个位，
 * 这里把按钮挂进去。
 */
function mount(): void {
  const slot = document.querySelector<HTMLElement>(SLOT);
  if (!slot || slot.querySelector(`[${MARK}]`)) {
    return;
  }

  const box = document.createElement('div');
  box.className = 'lang-toggle';
  box.setAttribute(MARK, '');
  box.innerHTML =
    '<button type="button" data-lang-btn="zh">中</button>' +
    '<button type="button" data-lang-btn="en">EN</button>';

  box.addEventListener('click', (event) => {
    const button = (event.target as HTMLElement)?.closest<HTMLElement>(
      '[data-lang-btn]',
    );
    const lang = button?.dataset.langBtn;
    if (lang === 'zh' || lang === 'en') {
      setLang(lang);
    }
  });

  slot.appendChild(box);
}

export function onRouteDidUpdate(): void {
  mount();
  applyLang(getLang());
}
