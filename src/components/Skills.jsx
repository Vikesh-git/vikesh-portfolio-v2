
import { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion
} from 'framer-motion';

import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiFirebase,
  SiGit,
  SiGithub,
  SiThreedotjs,
  SiFramer
} from 'react-icons/si';

import { FaCss3Alt } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';

import skills, { learningRoadmap } from '../data/skills.js';

const iconMap = {
  SiHtml5,
  FaCss3Alt,
  SiJavascript,
  SiReact,
  SiFirebase,
  SiGit,
  SiGithub,
  VscVscode,
  SiThreedotjs,
  SiFramer
};

const categories = [
  "All",
  ...new Set(skills.map(skill => skill.category))
];

export default function Skills() {

  const [activeCategory, setActiveCategory] = useState("All");

  const reduceMotion = useReducedMotion();

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter(
          skill => skill.category === activeCategory
        );

  return (
    <section id="skills" className="skills-section container">

      <div className="section-meta mono">
        <span className="orange">
          05 / TECHNICAL ARSENAL
        </span>
        <span>MY TOOLKIT</span>
      </div>

      <motion.div
        className="skills-header"
        initial={reduceMotion ? false : {
          opacity: 0,
          y: 40
        }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduceMotion ? 0 : 0.8 }}
      >
        <h2 className="section-title">
          TOOLS OF
          <br />
          <span className="orange">CREATION.</span>
        </h2>

        <p>
          Technologies I use to turn ideas into
          functional, interactive and meaningful
          digital experiences.
        </p>
      </motion.div>

      {/* Category Filters */}

      <div className="skills-filters">

        {categories.map(category => (

          <button
            key={category}
            type="button"
            aria-pressed={activeCategory === category}
            className={`skill-filter mono ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>

        ))}

      </div>

      {/* Technology Cards */}

      <motion.div
        layout={!reduceMotion}
        className="skills-grid"
      >

        <AnimatePresence mode="popLayout">

          {filteredSkills.map(skill => {

            const Icon = iconMap[skill.icon];

            return (

              <motion.article
                layout={!reduceMotion}
                key={skill.id}
                className="skill-card"
                style={{ "--skill-color": skill.color }}
                initial={reduceMotion ? false : {
                  opacity: 0,
                  scale: 0.9
                }}
                animate={{
                  opacity: 1,
                  scale: 1
                }}
                exit={{
                  opacity: 0,
                  scale: reduceMotion ? 1 : 0.9
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.3
                }}
                whileHover={reduceMotion ? undefined : {
                  y: -6
                }}
              >

                <span className="skill-number mono">
                  / {String(skill.id).padStart(2, "0")}
                </span>

                <div className="skill-icon">
                  {Icon && <Icon aria-hidden="true" />}
                </div>

                <h3>{skill.name}</h3>

                <span className="skill-category mono">
                  {skill.category}
                </span>

              </motion.article>

            );

          })}

        </AnimatePresence>

      </motion.div>

      {/* Learning Roadmap */}

      <div className="learning-roadmap">

        <div className="learning-header">
          <span className="orange mono">
            / NEXT ON MY ROADMAP
          </span>

          <h3>Always learning.</h3>

          <p>
            Expanding my frontend foundation
            towards full-stack development.
          </p>
        </div>

        <div className="learning-technologies">

          {learningRoadmap.map(technology => (
            <span
              key={technology}
              className="learning-tag mono"
            >
              {technology}
            </span>
          ))}

        </div>

      </div>

      <div className="skills-footer mono">
        NEVER STOP LEARNING. NEVER STOP BUILDING.
      </div>

    </section>
  );
}
