"use client";

import { motion } from "motion/react";
import {
  FaCode,
  FaDatabase,
  FaFigma,
  FaMobileAlt,
  FaPaintBrush,
  FaReact,
  FaServer,
} from "react-icons/fa";

const skillGroups = [
  {
    title: "Frontend Skills",
    items: [
      { icon: <FaReact />, name: "React.js", percentage: 92 },
      { icon: <FaCode />, name: "Next.js", percentage: 88 },
      { icon: <FaPaintBrush />, name: "Responsive UI", percentage: 94 },
      { icon: <FaFigma />, name: "Figma to Code", percentage: 86 },
    ],
  },
  {
    title: "App Development",
    items: [
      { icon: <FaMobileAlt />, name: "Flutter", percentage: 95 },
      { icon: <FaMobileAlt />, name: "Android", percentage: 84 },
      { icon: <FaCode />, name: "Dart", percentage: 90 },
      { icon: <FaReact />, name: "Cross Platform", percentage: 89 },
    ],
  },
  {
    title: "Backend & Tools",
    items: [
      { icon: <FaDatabase />, name: "Firebase", percentage: 87 },
      { icon: <FaServer />, name: "REST APIs", percentage: 85 },
      { icon: <FaCode />, name: "JavaScript", percentage: 90 },
      { icon: <FaDatabase />, name: "Database Design", percentage: 82 },
    ],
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
      staggerChildren: 0.13,
      delayChildren: 0.12,
    },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 34, rotateX: 8 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">

        <motion.div
          className="section-heading section-heading-accent"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
        >
          <h2>Skills & Expertise</h2>
        </motion.div>

        <motion.div
          className="skill-cards-grid"
          variants={gridReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skillGroups.map((group) => (
            <motion.article className="skill-card" key={group.title} variants={cardReveal}>
              <h3>{group.title}</h3>

              <div className="skill-list">
                {group.items.map((skill) => (
                  <div className="skill-row" key={skill.name}>
                    <div className="skill-row-top">
                      <span className="skill-icon">{skill.icon}</span>
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percent">{skill.percentage}%</span>
                    </div>

                    <div className="skill-bar" aria-label={`${skill.name} ${skill.percentage}%`}>
                      <motion.span
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
