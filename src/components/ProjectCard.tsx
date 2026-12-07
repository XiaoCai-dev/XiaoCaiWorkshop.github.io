import React from 'react';
import Link from '@docusaurus/Link';
import type {ProjectMeta} from '@site/src/components/ProjectHeader';

export default function ProjectCard({
  project,
}: {
  project: ProjectMeta;
}): JSX.Element {
  const meta = [project.year, ...(project.tags ?? [])].filter(Boolean).join(' · ');

  return (
    <Link to={`/projects/${project.slug}`} className="project-card">
      <div className="project-card__top">
        <div className="project-card__head">
          <h3
            className="project-card__title"
            style={project.accent ? {color: project.accent} : undefined}
          >
            {project.name}
          </h3>
          {project.tagline ? (
            <p className="project-card__tagline">{project.tagline}</p>
          ) : null}
        </div>
        <span className="project-card__arrow" aria-hidden="true">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>

      {project.description ? (
        <p className="project-card__desc">{project.description}</p>
      ) : null}

      {meta ? <p className="project-card__meta">{meta}</p> : null}
    </Link>
  );
}
