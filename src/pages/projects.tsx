import React from 'react';
import Layout from '@theme/Layout';
import ProjectCard from '@site/src/components/ProjectCard';
import {useProjects} from '@site/src/components/ProjectHeader';
import {t} from '@site/src/i18n/ui';

export default function Projects(): JSX.Element {
  const projects = useProjects();

  return (
    <Layout title={t('projects.label')} description={t('projects.heading')}>
      <section className="page page--wide">
        <p className="page__label" data-i18n="projects.label">
          {t('projects.label')}
        </p>

        <h1 className="page__title" data-i18n="projects.heading">
          {t('projects.heading')}
        </h1>

        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </Layout>
  );
}
