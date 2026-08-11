"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FaMapMarkerAlt, FaCode, FaMobileAlt } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="about-section">

      <div className="about-container">

        {/* LEFT IMAGE */}
        <motion.div
          className="about-image-wrapper"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="about-image-glow"></div>

          <div className="about-portrait-card">
            <div className="about-image">
              <Image
                src="/profile.png"
                alt="Jaykishan Soni"
                fill
                sizes="(max-width: 640px) 82vw, (max-width: 900px) 420px, 440px"
                priority
              />
            </div>

            <div className="about-image-badge about-image-badge-top">
              Flutter
            </div>

            <div className="about-image-badge about-image-badge-bottom">
              Next.js
            </div>
          </div>
        </motion.div>


        {/* RIGHT CONTENT */}
        <div className="about-content">

          {/* CARD 1 */}
          <motion.div
            className="about-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <div className="about-card-icon">
              <FaCode />
            </div>

            <h3>
              Software Developer
            </h3>

            <p>
              Passionate Software Developer and B.Tech Computer
              Science & Engineering graduate specializing in
              Artificial Intelligence and Data Science. I enjoy
              building modern, responsive and user-friendly
              applications using Flutter, React.js, Next.js,
              Android and Firebase.
            </p>

          </motion.div>


          {/* CARD 2 */}
          <motion.div
            className="about-card location-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >

            <div className="about-card-icon">
              <FaMapMarkerAlt />
            </div>

            <h3>
              Location
            </h3>

            <div className="location-text">
              <span className="location-dot"></span>
              Jaipur, Rajasthan, India
            </div>

          </motion.div>


          {/* CARD 3 */}
          <motion.div
            className="about-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >

            <div className="about-card-icon">
              <FaMobileAlt />
            </div>

            <h3>
              Focus Areas
            </h3>

            <div className="focus-tags">

              <span>Flutter</span>
              <span>React.js</span>
              <span>Next.js</span>
              <span>Android</span>
              <span>Firebase</span>
              <span>REST APIs</span>
              <span>UI Development</span>
              <span>Full Stack</span>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}
