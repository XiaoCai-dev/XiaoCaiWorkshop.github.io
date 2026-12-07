/**
 * Obsidian 风格的 `[[wikilink]]` → Markdown 链接。
 *
 * 解析规则（和原来 Astro 版一致）：
 *   [[target]]           → 指向同项目内名为 target 的文档
 *   [[target|别名]]      → 链接文字换成别名
 *   [[target#锚点]]      → 带上锚点
 *   ![[a.png]]           → 渲染成图片
 *
 * target 只按「文件名（不含 .md）」匹配，不做跨项目解析；同名文件取第一个。
 * 找不到目标时保持原样输出，构建不会因此失败。
 */

const fs = require('node:fs');
const path = require('node:path');

const WIKI = /(!?)\[\[([^\]]+)\]\]/g;
const IMAGE = /\.(png|jpe?g|gif|svg|webp|avif|bmp)$/i;

/** 递归收集某个项目目录下的所有 md，建立 basename → 相对路径 的索引。 */
function buildIndex(dir) {
  const index = new Map();
  const walk = (current) => {
    if (!fs.existsSync(current)) {
      return;
    }
    for (const entry of fs.readdirSync(current, {withFileTypes: true})) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (/\.mdx?$/i.test(entry.name)) {
        const key = entry.name.replace(/\.mdx?$/i, '').toLowerCase();
        if (!index.has(key)) {
          index.set(key, path.relative(dir, full).split(path.sep).join('/'));
        }
      }
    }
  };
  walk(dir);
  return index;
}

/** 把文本节点里的 wikilink 拆成 [文本, 链接, 文本...]。 */
function splitNode(value, index, routeBasePath) {
  const nodes = [];
  let last = 0;
  let match;
  WIKI.lastIndex = 0;
  while ((match = WIKI.exec(value)) !== null) {
    if (match.index > last) {
      nodes.push({type: 'text', value: value.slice(last, match.index)});
    }
    const embed = match[1] === '!';
    const [targetRaw, aliasRaw] = match[2].split('|');
    const target = (targetRaw || '').trim();
    const alias = (aliasRaw || target).trim();
    const [namePart, anchorPart] = target.split('#');
    const file = index.get(namePart.trim().toLowerCase());
    const anchor = anchorPart ? `#${anchorPart}` : '';

    if (!file) {
      // 解析不到就原样保留，避免构建失败
      nodes.push({type: 'text', value: match[0]});
    } else {
      const url = `${routeBasePath}/${file.replace(/\.mdx?$/i, '')}${anchor}`;
      if (embed && IMAGE.test(namePart)) {
        nodes.push({type: 'image', url, alt: alias});
      } else if (embed) {
        nodes.push({
          type: 'link',
          url,
          data: {hProperties: {className: ['wikilink', 'embed']}},
          children: [{type: 'text', value: `📄 ${alias}`}],
        });
      } else {
        nodes.push({
          type: 'link',
          url,
          data: {hProperties: {className: ['wikilink']}},
          children: [{type: 'text', value: alias}],
        });
      }
    }
    last = match.index + match[0].length;
  }
  if (last < value.length) {
    nodes.push({type: 'text', value: value.slice(last)});
  }
  return nodes;
}

function walk(node, index, routeBasePath) {
  if (!Array.isArray(node.children)) {
    return;
  }
  for (let i = 0; i < node.children.length; i += 1) {
    const child = node.children[i];
    if (child.type === 'text' && child.value && child.value.includes('[[')) {
      const nodes = splitNode(child.value, index, routeBasePath);
      node.children.splice(i, 1, ...nodes);
      i += nodes.length - 1;
    } else {
      walk(child, index, routeBasePath);
    }
  }
}

module.exports = function remarkWikilinks(options = {}) {
  const project = options.project;
  const baseUrl = (options.baseUrl || '/').replace(/\/$/, '');
  const routeBasePath = `${baseUrl}/projects/${project}`;
  const contentDir = path.join(__dirname, '..', 'content', project);
  const index = buildIndex(contentDir);

  return (tree) => {
    walk(tree, index, routeBasePath);
  };
};
