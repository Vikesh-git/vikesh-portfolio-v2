
import { motion, useReducedMotion } from 'framer-motion';

export default function About() {

  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="about-section container">

      <div className="section-meta mono">
        <span className="orange">03 / ABOUT ME</span>
        <span>THE PERSON BEHIND THE CODE</span>
      </div>

      <motion.h2
        className="section-title about-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        BEYOND
        <br />
        <span className="orange">THE CODE.</span>
      </motion.h2>

      <div className="about-grid">

        <div className="about-visual">

          <div className="about-photo-placeholder">
            <span>VK</span>
          </div>

          <span className="about-photo-label mono">
            VIKESH K / DEVELOPER
          </span>

        </div>

        <motion.div
          className="about-content"
          initial={reduceMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <span className="mono orange">
            / A LITTLE ABOUT ME
          </span>

          <h3>
            Curiosity drives me.
            <br />
            Code empowers me.
          </h3>

          <p>
            I'm Vikesh K, a Computer Science and
            Engineering graduate from SNS College
            of Technology, passionate about building
            modern, responsive and user-focused
            web applications.
          </p>

          <p>
            My journey combines frontend development,
            digital marketing and business development,
            helping me understand both technology
            and real-world business needs.
          </p>

          <p>
            I'm currently strengthening my JavaScript
            and React skills while working towards
            becoming a MERN Stack Developer.
          </p>

          <div className="about-status mono">
            <span className="status-dot"></span>
            OPEN TO DEVELOPER OPPORTUNITIES
          </div>

        </motion.div>

      </div>

      <div className="about-stats">

        <div className="stat-item">
          <h3>8.19</h3>
          <span className="mono">CGPA</span>
        </div>

        <div className="stat-item">
          <h3>05</h3>
          <span className="mono">FEATURED PROJECTS</span>
        </div>

        <div className="stat-item">
          <h3>2026</h3>
          <span className="mono">GRADUATION</span>
        </div>

      </div>

    </section>
  );
}
