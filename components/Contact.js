"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  FaCheckCircle,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaPhoneAlt,
} from "react-icons/fa";

export default function Contact() {
  const [status, setStatus] = useState({
    type: "idle",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Message send nahi ho paya.");
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Message sent successfully. I will contact you soon.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Message send nahi ho paya. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-container">
        <motion.div
          className="contact-copy"
          initial={{ opacity: 0, x: -34 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div className="section-heading section-heading-left section-heading-accent">
            <h2>Let&apos;s Build Something Great</h2>
            <p>
              Share your app, website or dashboard idea and I will help turn it into a clean,
              professional digital product.
            </p>
          </div>

          <div className="contact-details">
            <a href="mailto:sonijaykishan913@gmail.com">
              <FaEnvelope />
              <span>sonijaykishan913@gmail.com</span>
            </a>
            <a href="tel:+918949753268">
              <FaPhoneAlt />
              <span>+91 89497 53268</span>
            </a>
            <p>
              <FaMapMarkerAlt />
              <span>India, available for remote work</span>
            </p>
          </div>

          <div className="contact-availability">
            <FaCheckCircle />
            <div>
              <strong>Available for new projects</strong>
              <span>Mobile apps, portfolios and custom dashboards</span>
            </div>
          </div>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 34 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
        >
          <div className="form-row">
            <input type="text" name="name" placeholder="Your name" required />
            <input type="email" name="email" placeholder="Email address" required />
          </div>
          <input type="text" name="subject" placeholder="Project type" required />
          <textarea name="message" rows="5" placeholder="Tell me about your project" required />
          <button type="submit" disabled={isSubmitting}>
            <FaPaperPlane />
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
          {status.message ? (
            <p className={`form-status form-status-${status.type}`}>
              {status.message}
            </p>
          ) : null}
        </motion.form>
      </div>
    </section>
  );
}
