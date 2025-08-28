// src/LuxurySection.js
import React from "react";
import { motion } from "framer-motion";
import "./LuxurySection.css";

const LuxurySection = () => {
  return (
    <section className="luxury-section">
      <div className="luxury-container">
        {/* Text with fade-in from left */}
        <motion.div
          className="luxury-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2>Luxuriate in your drive, <br /> savor every journey</h2>
          <p>Experience comfort, style, and performance with our top-tier car rentals. Your perfect ride awaits.</p>
          <button className="btn">Book Now</button>
        </motion.div>

        {/* Image with fade-in from right */}
        <motion.div
          className="luxury-image"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <img src="/images/luxury.jpg" alt="Luxury Car & Lifestyle" />
        </motion.div>
      </div>
    </section>
  );
};

export default LuxurySection;
