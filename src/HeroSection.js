import React from "react";
import { ReactTyped } from "react-typed";
import "./App.css";

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          <ReactTyped
            strings={[
              "Find Your Perfect Ride",
              "Affordable Rentals",
              "Luxury Cars",
            ]}
            typeSpeed={50}
            backSpeed={30}
            loop
          />
        </h1>
        <p>Book your dream car today with unbeatable deals.</p>
        <button className="btn">Explore Cars</button>
      </div>
    </section>
  );
}

export default HeroSection;
