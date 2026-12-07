import React from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {t} from '@site/src/i18n/ui';

type HomeData = Record<string, string | string[] | undefined>;

const str = (value: string | string[] | undefined): string =>
  typeof value === 'string' ? value : '';

export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  const home = (siteConfig.customFields?.home ?? {}) as HomeData;

  const name = str(home.name) || 'XiaoCai';
  const focus = Array.isArray(home.focus) ? (home.focus as string[]) : [];
  const contactZh = str(home.contact_zh) || str(home.contact);
  const contactEn = str(home.contact_en) || str(home.contact);

  return (
    <Layout
      description={
        str(home.tagline_zh) ||
        'AI Agent 开发者 & 构建者 —— 项目与文档的知识库。'
      }
    >
      <section className="hero">
        <h1 className="hero__title">
          <span data-i18n="home.greetingPrefix">{t('home.greetingPrefix')}</span>{' '}
          {name}
          <span data-i18n="home.greetingSuffix">{t('home.greetingSuffix')}</span>
        </h1>

        <p
          className="hero__role"
          data-i18n-zh={str(home.role_zh)}
          data-i18n-en={str(home.role_en)}
        >
          {str(home.role_zh) || t('home.role')}
        </p>

        <p
          className="hero__tagline"
          data-i18n-zh={str(home.tagline_zh)}
          data-i18n-en={str(home.tagline_en)}
        >
          {str(home.tagline_zh) || t('home.tagline')}
        </p>

        {focus.length > 0 ? (
          <div className="hero__chips">
            {focus.map((item) => (
              <span className="chip" key={item}>
                {item}
              </span>
            ))}
          </div>
        ) : null}

        {str(home.welcome_zh) ? (
          <p
            className="hero__welcome"
            data-i18n-zh={str(home.welcome_zh)}
            data-i18n-en={str(home.welcome_en)}
          >
            {str(home.welcome_zh)}
          </p>
        ) : null}

        {contactZh ? (
          <p
            className="hero__contact"
            data-i18n-zh={contactZh}
            data-i18n-en={contactEn}
          >
            {contactZh}
          </p>
        ) : null}
      </section>
    </Layout>
  );
}
