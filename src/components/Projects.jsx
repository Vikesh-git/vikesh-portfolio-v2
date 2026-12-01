
import { motion, useReducedMotion } from 'framer-motion';
import ProjectCard from './ProjectCard.jsx';
import projects from '../data/projects';

export default function Projects() {

  const reduceMotion = useReducedMotion();

  return (
    <section id="work" className="projects-section container">

      <div className="section-meta mono">
        <span className="orange">02 / SELECTED WORK</span>
        <span>2024 — 2026</span>
      </div>

      <motion.div
        className="projects-header"
        initial={reduceMotion ? false : {
          opacity: 0,
          y: 40
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >

        <h2 className="section-title">
          BUILT WITH
          <br />
          <span className="orange">PURPOSE.</span>
        </h2>

        <div className="projects-intro">
          <span className="mono orange">
            / {String(projects.length).padStart(2, '0')} PROJECTS
          </span>

          <p>
            A collection of digital experiences,
            technical experiments and real-world
            solutions built with curiosity,
            creativity and code.
          </p>
        </div>

      </motion.div>

      <div className="projects-grid">

        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}

      </div>

      <div className="projects-footer mono">
        <span>ALWAYS BUILDING. ALWAYS LEARNING.</span>

        <a
          href="https://github.com/Vikesh-git"
          target="_blank"
          rel="noopener noreferrer"
        >
          VIEW GITHUB ↗
        </a>
      </div>

    </section>
  );
}
