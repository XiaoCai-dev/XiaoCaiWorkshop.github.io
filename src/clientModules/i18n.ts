import {applyLang, getLang} from '@site/src/i18n/apply';

/**
 * Docusaurus 客户端模块：每次路由切换后重新应用语言。
 * 首屏（SSR 输出默认中文）在 hydration 完成后也会走到这里。
 */
export function onRouteDidUpdate(): void {
  applyLang(getLang());
}
