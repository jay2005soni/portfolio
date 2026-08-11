"use client";

import { motion } from "motion/react";
import {
  FaCode,
  FaDatabase,
  FaFire,
  FaMobileAlt,
  FaReact,
  FaTabletAlt,
} from "react-icons/fa";

const services = [
  {
    icon: <FaMobileAlt />,
    title: "Flutter Development",
    description:
      "Modern and responsive mobile applications using Flutter and Dart with clean and scalable architecture.",
  },
  {
    icon: <FaReact />,
    title: "React.js Development",
    description:
      "Interactive and responsive web applications built with React.js and modern frontend technologies.",
  },
  {
    icon: <FaCode />,
    title: "Next.js Development",
    description:
      "Fast, SEO-friendly and production-ready websites using Next.js and modern web development practices.",
  },
  {
    icon: <FaTabletAlt />,
    title: "Android Development",
    description:
      "Native Android applications using Java and XML with reliable performance and user-friendly interfaces.",
  },
  {
    icon: <FaFire />,
    title: "Firebase & APIs",
    description:
      "Firebase integration, authentication, databases and REST API integration for modern applications.",
  },
  {
    icon: <FaDatabase />,
    title: "Responsive Web Design",
    description:
      "Clean responsive interfaces that provide a smooth experience across desktop, tablet and mobile devices.",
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
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">

        <motion.div
          className="section-heading section-heading-accent"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.35 }}
        >
          <h2>Services</h2>

          <p>
            I provide modern digital solutions with clean design,
            reliable development and user-focused experiences.
          </p>
        </motion.div>

        <motion.div
          className="services-grid"
          variants={gridReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service) => (
            <motion.div className="service-card" key={service.title} variants={cardReveal}>

              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
