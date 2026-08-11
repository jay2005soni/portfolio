"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Mechanic Assign",
    category: "Flutter Service App",
    image: "/project-covers/mechanic-assign.svg",
    description:
      "A smart service workflow app for assigning nearby mechanics, tracking requests and managing emergency service status.",
    tags: ["Flutter", "Firebase", "Maps"],
    status: "Featured App",
  },
  {
    title: "Campus Connect",
    category: "Student Platform",
    image: "/project-covers/campus-connect.svg",
    description:
      "A student-focused campus app for notices, profiles, updates and smoother communication between students and departments.",
    tags: ["React", "Node.js", "MongoDB"],
    status: "Campus Product",
  },
  {
    title: "Fuel Tracker",
    category: "Tracking App",
    image: "/project-covers/fuel-tracker.svg",
    description:
      "A clean fuel management app for logging refills, monitoring mileage, comparing usage and visualizing vehicle expenses.",
    tags: ["Flutter", "Charts", "Storage"],
    status: "Utility App",
  },
];

const sectionReveal = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const gridReveal = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 38, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="portfolio-section">
      <div className="container">
        <motion.div
          className="section-heading section-heading-accent"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
        >
          <h2>Selected Work</h2>
          <p>
            Practical apps built with clean interfaces, responsive layouts and reliable user flows.
          </p>
        </motion.div>

        <motion.div
          className="project-grid"
          variants={gridReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {projects.map((project) => (
            <motion.article className="project-card" key={project.title} variants={cardReveal}>
              <div className="project-cover">
                <Image
                  src={project.image}
                  alt={`${project.title} cover`}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 980px) 45vw, 360px"
                />
                <span>{project.category}</span>
                <strong>{project.status}</strong>
              </div>

              <div className="project-content">
                <div>
                  <p className="project-kicker">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <a href="#contact" aria-label={`${project.title} details`}>
                    <FaExternalLinkAlt />
                  </a>
                  <a href="#contact" aria-label={`${project.title} source`}>
                    <FaGithub />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
