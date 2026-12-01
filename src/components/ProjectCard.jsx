
import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function ProjectCard({ project }) {

  const reduceMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  return (
    <motion.article
      className="project-card"
      initial={reduceMotion ? false : {
        opacity: 0,
        y: 60
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        amount: 0.15
      }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }}
    >

      {/* Project Image */}

      <div className="project-visual">

        <span className="project-index mono">
          / {project.id}
        </span>

        {!imageError && project.image ? (
          <img
            src={project.image}
            alt={`${project.title} project screenshot`}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="project-placeholder">
            <span className="mono">
              PROJECT / {project.id}
            </span>

            <h3>{project.title}</h3>

            <span className="mono">
              DIGITAL EXPERIENCE
            </span>
          </div>
        )}

      </div>

      {/* Project Information */}

      <div className="project-info">

        <div className="project-meta mono">
          <span>{project.id} / {project.category}</span>
        </div>

        <h3 className="project-title">
          {project.title}
        </h3>

        <p className="project-subtitle">
          {project.subtitle}
        </p>

        <p className="project-description">
          {project.description}
        </p>

        {/* Technologies */}

        {project.technologies?.length > 0 && (
          <div className="project-technologies">

            {project.technologies.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}

          </div>
        )}

        {/* Project Links */}

        <div className="project-links">

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link mono"
            >
              LIVE WEBSITE ↗
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link mono"
            >
              SOURCE CODE ↗
            </a>
          )}

        </div>

      </div>

    </motion.article>
  );
}
