
import { motion, useReducedMotion } from 'framer-motion';

import {
  FiArrowUp,
  FiGithub,
  FiLinkedin,
  FiMail
} from 'react-icons/fi';

import contact from '../data/contact.js';

const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "Work", href: "#work" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" }
];

const socialIcons = {
  email: FiMail,
  github: FiGithub,
  linkedin: FiLinkedin
};

export default function Footer() {

  const reduceMotion = useReducedMotion();

  const currentYear = new Date().getFullYear();

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth"
    });
  }

  return (

    <footer className="footer container">

      {/* Footer Top */}

      <div className="footer-top">

        <div className="footer-brand">

          <h3>
            VIKESH K<span className="orange">®</span>
          </h3>

          <p className="mono">
            DESIGNED TO MAKE A DIFFERENCE.
          </p>

        </div>

        <motion.button
          type="button"
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Back to top"
          whileHover={
            reduceMotion ? undefined : { y: -5 }
          }
          whileTap={
            reduceMotion ? undefined : { scale: 0.95 }
          }
        >
          <FiArrowUp />
          <span className="mono">BACK TO TOP</span>
        </motion.button>

      </div>

      {/* Oversized Footer Typography */}

      <motion.div
        className="footer-watermark"
        aria-hidden="true"
        initial={
          reduceMotion ? false : { opacity: 0, y: 30 }
        }
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.8
        }}
      >
        VIKESH K.
      </motion.div>

      {/* Footer Navigation */}

      <div className="footer-middle">

        <nav
          className="footer-nav"
          aria-label="Footer navigation"
        >

          {footerLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              className="mono"
            >
              {link.name}
            </a>
          ))}

        </nav>

        <div className="footer-socials">

          {contact.socials.map(social => {

            const Icon = socialIcons[social.icon];

            const isExternal =
              social.url.startsWith("https://");

            return (

              <a
                key={social.id}
                href={social.url}
                target={isExternal ? "_blank" : undefined}
                rel={
                  isExternal
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label={social.name}
              >
                {Icon && <Icon aria-hidden="true" />}
              </a>

            );

          })}

        </div>

      </div>

      {/* Footer Bottom */}

      <div className="footer-bottom mono">

        <span>
          © {currentYear} VIKESH K. ALL RIGHTS RESERVED.
        </span>

        <span>
          DESIGNED & DEVELOPED IN INDIA
        </span>

        <span className="orange">
          BUILT WITH REACT
        </span>

      </div>

    </footer>

  );
}
