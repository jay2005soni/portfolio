"use client";

import { motion } from "motion/react";
import { FaGithub, FaLinkedinIn, FaEnvelope } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="hero-section">

      {/* Background Glow */}
      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      {/* Floating Shapes */}
      <div className="floating-shape shape-one"></div>
      <div className="floating-shape shape-two"></div>
      <div className="floating-shape shape-three"></div>

      <div className="hero-container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          {/* Small Badge */}
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            Software Developer
          </motion.div>


          {/* Greeting */}
          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            Hi, I&apos;m
          </motion.p>


          {/* Name */}
          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8 }}
          >
            Jaykishan Soni
          </motion.h1>


          {/* Role */}
          <motion.h2
            className="hero-role"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Building Modern Digital Experiences
          </motion.h2>


          {/* Description */}
          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
          >
            Software Developer specializing in Flutter, React.js,
            Next.js and Android development. I create modern,
            responsive and user-focused digital experiences.
          </motion.p>


          {/* Social Links */}
          <motion.div
            className="social-links"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
          >

            <a
              href="https://github.com/jay2005soni"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/jaykishan-soni-0a7049291"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="mailto:sonijaykishan913@gmail.com"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>

          </motion.div>


          {/* Buttons */}
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85 }}
          >

            <a
              href="#contact"
              className="hero-primary-btn"
            >
              Hire Me
            </a>

            <a
              href="/Resume.pdf"
              download
              className="hero-secondary-btn"
            >
              Download CV
            </a>

          </motion.div>


          {/* Scroll Indicator */}
          <motion.div
            className="scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <span></span>
            <p>Scroll to explore</p>
          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}
