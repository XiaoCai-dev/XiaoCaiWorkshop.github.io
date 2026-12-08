import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useProjects} from '@site/src/components/ProjectHeader';
import {t} from '@site/src/i18n/ui';

type Data = Record<string, string | string[] | undefined>;

const str = (value: string | string[] | undefined): string =>
  typeof value === 'string' ? value : '';

const list = (value: string | string[] | undefined): string[] =>
  Array.isArray(value) ? value : [];

export default function About(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  const about = (siteConfig.customFields?.about ?? {}) as Data;
  const projects = useProjects();

  const name = str(about.name) || 'XiaoCai';
  const roleZh = str(about.role_zh) || t('home.role');
  const roleEn = str(about.role_en);
  const intro = list(about.intro);
  const focus = list(about.focus);
  const stack = list(about.stack);
  const github = str(about.github);
  const wechat = str(about.wechat);
  const email = str(about.email);

  return (
    <Layout title={t('about.label')}>
      <div className="portfolio">
        <header className="portfolio__hero">
          <p className="page__label" data-i18n="about.label">
            {t('about.label')}
          </p>

          <h1 className="portfolio__title">
            <span data-i18n="home.greetingPrefix">
              {t('home.greetingPrefix')}
            </span>{' '}
            {name}
            <span data-i18n="home.greetingSuffix">
              {t('home.greetingSuffix')}
            </span>
          </h1>

          <p
            className="portfolio__role"
            data-i18n-zh={roleZh}
            data-i18n-en={roleEn}
          >
            {roleZh}
          </p>

          {intro.length > 0 ? (
            <div className="portfolio__intro">
              {intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : null}

          {focus.length > 0 ? (
            <div className="hero__chips portfolio__chips">
              {focus.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          ) : null}

          <div className="portfolio__actions">
            {github ? (
              <a
                className="btn btn--solid"
                href={github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            ) : null}
            {email ? (
              <a className="btn" href={`mailto:${email}`}>
                Email
              </a>
            ) : null}
            <Link className="btn" to="/projects">
              <span data-i18n="about.allProjects">{t('about.allProjects')}</span>
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </header>

        {projects.length > 0 ? (
          <section className="portfolio__section">
            <h2 className="portfolio__heading" data-i18n="about.projects">
              {t('about.projects')}
            </h2>
            <div className="about-projects">
              {projects.map((project) => (
                <Link
                  key={project.slug}
                  to={`/projects/${project.slug}`}
                  className="about-project"
                >
                  <span className="about-project__top">
                    <span
                      className="about-project__name"
                      style={
                        project.accent ? {color: project.accent} : undefined
                      }
                    >
                      {project.name}
                    </span>
                    <span className="about-project__arrow" aria-hidden="true">
                      →
                    </span>
                  </span>
                  {project.tagline ? (
                    <span className="about-project__tagline">
                      {project.tagline}
                    </span>
                  ) : null}
                  <span className="about-project__meta">
                    {[project.year, ...(project.tags ?? [])]
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {stack.length > 0 ? (
          <section className="portfolio__section">
            <h2 className="portfolio__heading" data-i18n="about.stack">
              {t('about.stack')}
            </h2>
            <div className="portfolio__stack">
              {stack.map((item) => (
                <span className="stack-item" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </section>
        ) : null}

        {github || wechat || email ? (
          <section className="portfolio__section">
            <h2 className="portfolio__heading" data-i18n="about.contact">
              {t('about.contact')}
            </h2>
            <ul className="contact-list">
              {github ? (
                <li>
                  <span className="contact-list__label">GitHub</span>
                  <a href={github} target="_blank" rel="noopener noreferrer">
                    {github.replace(/^https?:\/\//, '')} ↗
                  </a>
                </li>
              ) : null}
              {wechat ? (
                <li>
                  <span className="contact-list__label">
                    <span data-i18n="about.wechat">{t('about.wechat')}</span>
                  </span>
                  <code>{wechat}</code>
                </li>
              ) : null}
              {email ? (
                <li>
                  <span className="contact-list__label">Email</span>
                  <a href={`mailto:${email}`}>{email}</a>
                </li>
              ) : null}
            </ul>
          </section>
        ) : null}
      </div>
    </Layout>
  );
}
