import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useActivePlugin} from '@docusaurus/plugin-content-docs/client';

export type ProjectMeta = {
  slug: string;
  name: string;
  tagline?: string;
  description?: string;
  year?: string;
  tags?: string[];
  github?: string;
  accent?: string;
};

export function useProjects(): ProjectMeta[] {
  const {siteConfig} = useDocusaurusContext();
  return (siteConfig.customFields?.projects ?? []) as ProjectMeta[];
}

/**
 * 项目页顶部横幅：返回项目列表 / 项目名（带主题色）/ 一句话介绍 / GitHub 链接。
 * 由当前 docs 实例的 id 反查 src/data/projects.json。
 */
export default function ProjectHeader(): JSX.Element | null {
  const plugin = useActivePlugin();
  const projects = useProjects();

  const meta = plugin
    ? projects.find((item) => item.slug === plugin.pluginId)
    : undefined;

  if (!meta) {
    return null;
  }

  return (
    <header className="project-header">
      <div className="project-header__inner">
        <div className="project-header__main">
          <Link
            to="/projects"
            className="project-header__back"
            data-i18n="project.backToList"
          >
            ← 项目
          </Link>
          <h1
            className="project-header__title"
            style={meta.accent ? {color: meta.accent} : undefined}
          >
            {meta.name}
          </h1>
          {meta.tagline ? (
            <p className="project-header__tagline">{meta.tagline}</p>
          ) : null}
        </div>
        {meta.github ? (
          <a
            className="project-header__github"
            href={meta.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        ) : null}
      </div>
    </header>
  );
}
