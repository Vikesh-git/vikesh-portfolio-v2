
import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

import {
  FiMail,
  FiArrowUpRight,
  FiCopy,
  FiCheck,
  FiGithub,
  FiLinkedin
} from 'react-icons/fi';

import contact from '../data/contact.js';

const socialIcons = {
  email: FiMail,
  linkedin: FiLinkedin,
  github: FiGithub
};

export default function Contact() {

  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const timerRef = useRef(null);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  async function copyEmail() {

    try {

      await navigator.clipboard.writeText(contact.email);

      setCopied(true);
      setCopyError(false);

      clearTimeout(timerRef.current);

      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2500);

    } catch (error) {

      setCopied(false);
      setCopyError(true);

    }
  }

  return (

    <section id="contact" className="contact-section container">

      <div className="section-meta mono">

        <span className="orange">
          06 / GET IN TOUCH
        </span>

        <span>AVAILABLE FOR WORK</span>

      </div>

      <motion.div
        className="contact-header"
        initial={reduceMotion ? false : {
          opacity: 0,
          y: 40
        }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: reduceMotion ? 0 : 0.8
        }}
      >

        <h2 className="contact-title">
          LET'S BUILD
          <br />
          SOMETHING
          <br />
          <span className="orange">GREAT.</span>
        </h2>

        <p>
          Have an opportunity, a project idea,
          or just want to connect?
          I'd love to hear from you.
        </p>

      </motion.div>

      {/* Contact Actions */}

      <div className="contact-actions">

        <motion.a
          href={`mailto:${contact.email}`}
          className="contact-primary-btn mono"
          whileHover={reduceMotion ? undefined : {
            scale: 1.03
          }}
          whileTap={reduceMotion ? undefined : {
            scale: 0.97
          }}
        >

          START A CONVERSATION

          <FiArrowUpRight />

        </motion.a>

        <button
          type="button"
          className={`copy-email-btn mono ${
            copied ? "copied" : ""
          }`}
          onClick={copyEmail}
        >

          {copied ? <FiCheck /> : <FiCopy />}

          {copied ? "EMAIL COPIED" : "COPY EMAIL"}

        </button>

        <span className="copy-feedback mono" role="status">
          {copied && "Email copied successfully."}

          {copyError &&
            "Unable to copy. Please copy the email manually."}
        </span>

      </div>

      {/* Email Address */}

      <div className="contact-email">

        <span className="mono">/ DIRECT EMAIL</span>

        <a href={`mailto:${contact.email}`}>
          {contact.email}
        </a>

      </div>

      {/* Social Media Cards */}

      <div className="contact-socials">

        {contact.socials.map((social, index) => {

          const Icon = socialIcons[social.icon];

          const isExternal =
            social.url.startsWith("https://");

          return (

            <motion.a
              key={social.id}
              href={social.url}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className="social-card"
              initial={reduceMotion ? false : {
                opacity: 0,
                y: 30
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : index * 0.12
              }}
            >

              <div className="social-icon">

                {Icon && <Icon aria-hidden="true" />}

              </div>

              <div className="social-info">

                <span className="mono">
                  / {social.id}
                </span>

                <h3>{social.name}</h3>

                <p>{social.description}</p>

              </div>

              <FiArrowUpRight className="social-arrow" />

            </motion.a>

          );

        })}

      </div>

      {/* Availability Status */}

      <div className="contact-availability mono">

        <div className="availability-status">

          <span className="status-dot"></span>

          {contact.availability.toUpperCase()}

        </div>

        <span>{contact.location.toUpperCase()}</span>

      </div>

    </section>

  );
}
