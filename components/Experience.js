"use client";

import { motion } from "motion/react";

const timeline = [
  {
    period: "May 2026 - July 2026",
    role: "Full Stack Developer",
    company: "Professional Job Experience",
    description:
      "Worked on real-world application development, building responsive interfaces, API-connected features and reliable product workflows.",
  },
  {
    period: "May 2024 - Jan 2025",
    role: "Developer Intern",
    company: "Internship Experience",
    description:
      "Completed internship training with hands-on project work, focusing on frontend development, app screens and clean implementation practices.",
  },
  {
    period: "2023 - 2024",
    role: "Frontend Developer",
    company: "Practice & Product Builds",
    description:
      "Strengthened UI engineering, component systems and mobile-first development through real project execution.",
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

const timelineReveal = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.12,
    },
  },
};

const itemReveal = {
  hidden: { opacity: 0, x: -34 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.58, ease: "easeOut" },
  },
};

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <motion.div
          className="section-heading section-heading-accent"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
        >
          <h2>Experience</h2>
          <p>Focused on practical delivery, clean implementation and smooth product experiences.</p>
        </motion.div>

        <motion.div
          className="timeline"
          variants={timelineReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {timeline.map((item) => (
            <motion.article className="timeline-item" key={`${item.period}-${item.role}`} variants={itemReveal}>
              <div className="timeline-dot" />
              <div className="timeline-card">
                <span>{item.period}</span>
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.description}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
