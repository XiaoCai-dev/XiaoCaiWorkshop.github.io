import React from 'react';
import Layout from '@theme/Layout';
import {t} from '@site/src/i18n/ui';

const FOCUS = ['AI', 'Agent', 'Backend', 'SaaS', 'Developer Tools'];

export default function About(): JSX.Element {
  return (
    <Layout title={t('about.label')}>
      <section className="page">
        <p className="page__label" data-i18n="about.label">
          {t('about.label')}
        </p>

        <h1 className="page__title">
          <span data-i18n="home.greetingPrefix">{t('home.greetingPrefix')}</span>{' '}
          XiaoCai
          <span data-i18n="home.greetingSuffix">{t('home.greetingSuffix')}</span>
        </h1>

        <p className="page__subtitle" data-i18n="home.role">
          {t('home.role')}
        </p>

        <p className="page__body" data-i18n="about.body">
          {t('about.body')}
        </p>

        <div className="page__block">
          <p className="page__label page__label--sm" data-i18n="about.exploring">
            {t('about.exploring')}
          </p>
          <div className="hero__chips">
            {FOCUS.map((item) => (
              <span className="chip" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
