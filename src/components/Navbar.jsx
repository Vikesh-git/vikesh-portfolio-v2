import { useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion
} from 'framer-motion';

import {
  FiMenu,
  FiX,
  FiArrowUpRight
} from 'react-icons/fi';

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Work", href: "#work" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" }
];

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const reduceMotion = useReducedMotion();

  useEffect(() => {

    function handleScroll() {
      setScrolled(window.scrollY > 50);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);

  useEffect(() => {

    function handleEscape(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };

  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (

    <header
      className={`site-header ${scrolled ? "scrolled" : ""}`}
    >

      <motion.nav
        className="navbar container"
        aria-label="Main navigation"
        initial={
          reduceMotion ? false : { opacity: 0, y: -20 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.6 }}
      >

        {/* Brand */}

        <a
          href="#home"
          className="nav-brand"
          onClick={closeMenu}
        >
          VIKESH K<span className="orange">.</span>
        </a>

        {/* Desktop Navigation */}

        <div className="desktop-nav">

          {navLinks.slice(1, 5).map(link => (

            <a
              key={link.name}
              href={link.href}
              className="mono"
            >
              {link.name.toUpperCase()}
            </a>

          ))}

        </div>

        {/* Desktop CTA */}

        <a
          href="#contact"
          className="nav-contact-btn mono"
        >
          LET'S TALK <FiArrowUpRight />
        </a>

        {/* Mobile Toggle */}

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </motion.nav>

      {/* Mobile Navigation */}

      <AnimatePresence>

        {menuOpen && (

          <motion.nav
            id="mobile-navigation"
            className="mobile-navigation"
            aria-label="Mobile navigation"
            initial={
              reduceMotion ? false : { opacity: 0, y: -15 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: reduceMotion ? 0 : 0.3 }}
          >

            <div className="mobile-nav-content container">

              {navLinks.map((link, index) => (

                <a
                  key={link.name}
                  href={link.href}
                  className="mobile-nav-link"
                  onClick={closeMenu}
                >

                  <span className="mono orange">
                    0{index + 1} /
                  </span>

                  <span className="mobile-link-name">
                    {link.name.toUpperCase()}
                  </span>

                  <FiArrowUpRight />

                </a>

              ))}

              <div className="mobile-nav-footer mono">
                AVAILABLE FOR DEVELOPER OPPORTUNITIES
              </div>

            </div>

          </motion.nav>

        )}

      </AnimatePresence>

    </header>

  );
}