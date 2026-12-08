import fs from 'node:fs';
import path from 'node:path';
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

/* -------------------------------------------------------------------------- */
/* 站点身份 —— 只改这里                                                        */
/* -------------------------------------------------------------------------- */

/** 站点根 URL（GitHub Pages 的域名，不带仓库路径） */
const SITE_URL = 'https://xiaocai-dev.github.io';

/**
 * 站点路径前缀。
 * - 仓库是 `<user>.github.io`（用户主页）→ '/'
 * - 仓库是普通项目仓库 → '/<仓库名>/'
 * 当前仓库 XiaoCaiWorkshop.github.io ≠ xiaocai-dev.github.io，属于项目主页。
 */
const BASE_URL = '/XiaoCaiWorkshop.github.io/';

const ROOT = __dirname;
const CONTENT_DIR = path.join(ROOT, 'content');
const PROJECTS_JSON = path.join(ROOT, 'src/data/projects.json');

type ProjectMeta = {
  slug: string;
  name: string;
  tagline?: string;
  description?: string;
  year?: string;
  tags?: string[];
  github?: string;
  accent?: string;
};

const projects: ProjectMeta[] = JSON.parse(
  fs.readFileSync(PROJECTS_JSON, 'utf8'),
);

/**
 * 极简 frontmatter 解析：只支持 `key: value` 与 `key:` + `  - item` 两种写法，
 * 足够覆盖 content/README.md 的首页字段，不引第三方依赖。
 */
function readFrontmatter(file: string): Record<string, string | string[]> {
  if (!fs.existsSync(file)) {
    return {};
  }
  const raw = fs.readFileSync(file, 'utf8');
  const matched = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!matched) {
    return {};
  }
  const out: Record<string, string | string[]> = {};
  let listKey: string | null = null;
  for (const line of matched[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) {
      continue;
    }
    const listItem = line.match(/^\s+-\s+(.*)$/);
    if (listItem && listKey) {
      (out[listKey] as string[]).push(listItem[1].trim());
      continue;
    }
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) {
      continue;
    }
    const [, key, value] = kv;
    if (value === '') {
      out[key] = [];
      listKey = key;
    } else {
      out[key] = value.replace(/^["']|["']$/g, '');
      listKey = null;
    }
  }
  return out;
}

/** content/README.md 的 frontmatter = 首页 hero 文案（中英双语字段） */
const home = readFrontmatter(path.join(CONTENT_DIR, 'README.md'));

/** content/about.md 的 frontmatter = 关于页（作品集）内容 */
const about = readFrontmatter(path.join(CONTENT_DIR, 'about.md'));

/* -------------------------------------------------------------------------- */
/* 每个 content/<slug>/ 文件夹 = 一个 docs 插件实例                             */
/* -------------------------------------------------------------------------- */

const docsPlugins: Config['plugins'] = projects
  .filter((project) => fs.existsSync(path.join(CONTENT_DIR, project.slug)))
  .map((project) => [
    '@docusaurus/plugin-content-docs',
    {
      id: project.slug,
      path: path.join('content', project.slug),
      // 路由：/projects/<slug>/  →  content/<slug>/README.md
      routeBasePath: `projects/${project.slug}`,
      sidebarPath: path.join(ROOT, 'sidebars.js'),
      breadcrumbs: false,
      showLastUpdateTime: false,
      include: ['**/*.{md,mdx}'],
      remarkPlugins: [
        [
          require('./plugins/remark-wikilinks'),
          {project: project.slug, baseUrl: BASE_URL},
        ],
      ],
    },
  ]);

/* -------------------------------------------------------------------------- */

const config: Config = {
  title: 'XiaoCai',
  tagline: 'AI Agent 开发者 & 构建者',
  url: SITE_URL,
  baseUrl: BASE_URL,

  // 目录式 URL（/projects/x/ → x/index.html），对 GitHub Pages 最稳。
  trailingSlash: true,

  favicon: 'favicon.svg',
  organizationName: 'XiaoCai-dev',
  projectName: 'XiaoCaiWorkshop.github.io',
  deploymentBranch: 'gh-pages',

  // 'warn' 而不是 'throw'：content 里目前有一处历史死链（./LICENSE），
  // 不想因为内容问题阻断部署。修好之后可以改回 'throw'。
  onBrokenLinks: 'warn',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
      onBrokenMarkdownImages: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  // 暴露给页面的数据：首页 hero 文案 + 关于页内容 + 项目元数据
  customFields: {
    home,
    about,
    projects,
  },

  presets: [
    [
      'classic',
      {
        // 站点不是博客：docs 由上面按项目逐个注册，blog 关掉
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: docsPlugins,

  clientModules: [
    './src/clientModules/i18n.ts',
    './src/clientModules/lang-toggle.ts',
    './src/clientModules/sidebar-filter.ts',
  ],

  themeConfig: {
    image: 'favicon.svg',
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: '',
      hideOnScroll: false,
      items: [
        {to: '/about', label: '关于', position: 'left', className: 'nav-pill'},
        {to: '/projects', label: '项目', position: 'left', className: 'nav-pill'},
        {
          href: 'https://github.com/XiaoCai-dev',
          label: 'GitHub',
          position: 'left',
          className: 'nav-pill nav-pill--external',
        },
        {
          // Docusaurus 3 没有 custom navbar item，用一个占位容器，
          // 由 src/clientModules/lang-toggle.ts 挂上中/EN 按钮。
          type: 'html',
          position: 'right',
          value: '<div id="lang-toggle-slot"></div>',
        },
      ],
    },
    footer: {
      style: 'light',
      copyright: `© ${new Date().getFullYear()} XiaoCai`,
    },
    prism: {
      theme: prismThemes.oneLight,
      darkTheme: prismThemes.oneDark,
      additionalLanguages: ['bash', 'json', 'python', 'diff'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
