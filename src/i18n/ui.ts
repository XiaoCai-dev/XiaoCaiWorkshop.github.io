export type Lang = 'zh' | 'en';

export const DEFAULT_LANG: Lang = 'zh';

/**
 * 站点外壳（导航、首页、标签）的中英文案。
 * 正文内容不翻译 —— 写什么渲染什么，和原来一致。
 *
 * 组件里先用 t() 渲染默认语言，再给元素打上 data-i18n="<key>"，
 * 客户端脚本（src/clientModules/i18n.ts）会按 localStorage 里的选择替换。
 */
export const UI: Record<Lang, Record<string, string>> = {
  zh: {
    'nav.about': '关于',
    'nav.projects': '项目',
    'nav.github': 'GitHub',

    'home.greetingPrefix': '你好，我是',
    'home.greetingSuffix': '。',
    'home.role': 'AI Agent 开发者 & 构建者',
    'home.tagline': '我构建 AI agents、工具和产品，把想法变成现实。',
    'home.welcome': '欢迎来到我的小角落。',

    'about.label': '关于',
    'about.body': '我专注于 AI agents、后端系统，以及把想法变成现实的产品。',
    'about.exploring': '目前正在探索',
    'about.projects': '在做的项目',
    'about.stack': '技术栈',
    'about.contact': '联系我',
    'about.wechat': '微信',
    'about.allProjects': '全部项目',

    'projects.label': '项目',
    'projects.heading': '我正在构建的东西。',

    'project.files': '文件',
    'project.search': '搜索文件…',
    'project.noResults': '没有匹配的文件',
    'project.onThisPage': '本页目录',
    'project.noSections': '暂无章节',
    'project.backToList': '← 项目',
    'project.backToProject': '← 返回',

    'lang.zh': '中',
    'lang.en': 'EN',
  },
  en: {
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.github': 'GitHub',

    'home.greetingPrefix': "Hi, I'm",
    'home.greetingSuffix': '.',
    'home.role': 'Agent Developer & Builder.',
    'home.tagline':
      'I build AI agents, tools and products that turn ideas into something real.',
    'home.welcome': 'Welcome to my little corner.',

    'about.label': 'About',
    'about.body':
      'I work on AI agents, backend systems, and products that turn ideas into reality.',
    'about.exploring': 'Currently exploring',
    'about.projects': 'Things I build',
    'about.stack': 'Stack',
    'about.contact': 'Contact',
    'about.wechat': 'WeChat',
    'about.allProjects': 'All projects',

    'projects.label': 'Projects',
    'projects.heading': "Things I'm building.",

    'project.files': 'Files',
    'project.search': 'Search files…',
    'project.noResults': 'No matching files',
    'project.onThisPage': 'On this page',
    'project.noSections': 'No sections.',
    'project.backToList': '← Projects',
    'project.backToProject': '← Back to',

    'lang.zh': '中',
    'lang.en': 'EN',
  },
};

/** 渲染默认语言文案（服务端 / 首屏）。 */
export function t(key: string): string {
  return UI[DEFAULT_LANG][key] ?? key;
}
