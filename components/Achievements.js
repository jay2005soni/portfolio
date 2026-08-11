"use client";

import { motion } from "motion/react";

const stats = [
  { value: "20+", label: "Projects Completed" },
  { value: "3+", label: "Years Learning & Building" },
  { value: "12+", label: "Core Technologies" },
  { value: "100%", label: "Responsive Focus" },
];

const gridReveal = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const statReveal = {
  hidden: { opacity: 0, y: 26, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.52, ease: "easeOut" },
  },
};

export default function Achievements() {
  return (
    <section id="achievements" className="achievements-section">
      <div className="container">
        <motion.div
          className="stats-grid"
          variants={gridReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {stats.map((stat) => (
            <motion.div className="stat-card" key={stat.label} variants={statReveal}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
