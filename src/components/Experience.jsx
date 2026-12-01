
import { motion, useReducedMotion } from 'framer-motion';
import experiences from '../data/experience.js';

export default function Experience() {

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="experience-section container"
    >

      <div className="section-meta mono">
        <span className="orange">
          04 / CAREER JOURNEY
        </span>

        <span>2024 — PRESENT</span>
      </div>

      <motion.div
        className="experience-header"
        initial={reduceMotion ? false : {
          opacity: 0,
          y: 40
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.8
        }}
      >

        <h2 className="section-title">
          ALWAYS
          <br />
          <span className="orange">
            EVOLVING.
          </span>
        </h2>

        <p>
          Every experience has shaped the way
          I think, communicate and build
          digital solutions.
        </p>

      </motion.div>

      <div className="experience-timeline">

        {experiences.map((experience, index) => (

          <motion.article
            key={experience.id}
            className="experience-item"
            initial={reduceMotion ? false : {
              opacity: 0,
              x: -30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true,
              amount: 0.2
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : index * 0.1
            }}
          >

            <div className="timeline-marker">
              <span></span>
            </div>

            <div className="experience-date">

              <span className="mono orange">
                / {experience.id}
              </span>

              <p className="mono">
                {experience.duration}
              </p>

              {experience.current && (
                <span className="current-badge mono">
                  CURRENT ROLE
                </span>
              )}

            </div>

            <div className="experience-content">

              <h3>{experience.role}</h3>

              {experience.company && (
                <h4>{experience.company}</h4>
              )}

              <p>{experience.description}</p>

              <div className="experience-skills">

                {experience.skills.map((skill) => (
                  <span
                    key={skill}
                    className="tech-tag"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </div>

          </motion.article>

        ))}

      </div>

      <div className="experience-footer mono">
        EVERY EXPERIENCE BUILDS THE NEXT.
      </div>

    </section>
  );
}
