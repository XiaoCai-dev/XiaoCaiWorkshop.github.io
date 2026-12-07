import {t} from '@site/src/i18n/ui';

const MARK = 'data-tree-search';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * 给文档侧边栏（文件树）加一个过滤框。
 *
 * 不去改 Docusaurus 的折叠状态（那是 React 管的，直接动 DOM 容易打架），
 * 命中时把整棵树隐藏、换成一份扁平的匹配结果列表，清空后还原。
 */
function mount(): void {
  const container = document.querySelector<HTMLElement>(
    '.theme-doc-sidebar-container',
  );
  if (!container) {
    return;
  }
  const menu = container.querySelector<HTMLElement>('.menu');
  if (!menu || menu.querySelector(`[${MARK}]`)) {
    return;
  }

  const box = document.createElement('div');
  box.className = 'sidebar-search';
  box.innerHTML = `
    <input type="search" ${MARK} placeholder="${t('project.search')}"
      data-i18n-placeholder="project.search" autocomplete="off" />
    <div class="sidebar-search__results" hidden></div>
  `;
  menu.prepend(box);

  const input = box.querySelector<HTMLInputElement>('input');
  const results = box.querySelector<HTMLElement>('.sidebar-search__results');
  const tree = menu.querySelector<HTMLElement>('.theme-doc-sidebar-menu');
  if (!input || !results) {
    return;
  }

  const collect = () =>
    Array.from(menu.querySelectorAll<HTMLAnchorElement>('a.menu__link')).map(
      (link) => ({
        href: link.getAttribute('href') ?? '',
        text: (link.textContent ?? '').trim(),
      }),
    );

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    if (!query) {
      results.hidden = true;
      results.innerHTML = '';
      if (tree) {
        tree.hidden = false;
      }
      return;
    }
    const hits = collect().filter((item) =>
      item.text.toLowerCase().includes(query),
    );
    if (tree) {
      tree.hidden = true;
    }
    results.hidden = false;
    results.innerHTML = hits.length
      ? hits
          .map(
            (hit) =>
              `<a class="sidebar-search__hit" href="${escapeHtml(hit.href)}">${escapeHtml(hit.text)}</a>`,
          )
          .join('')
      : `<p class="sidebar-search__empty">${escapeHtml(t('project.noResults'))}</p>`;
  });
}

let retries = 0;

export function onRouteDidUpdate(): void {
  retries = 0;
  const attempt = () => {
    mount();
    if (!document.querySelector(`[${MARK}]`) && retries < 10) {
      retries += 1;
      window.setTimeout(attempt, 100);
    }
  };
  window.requestAnimationFrame(attempt);
}
