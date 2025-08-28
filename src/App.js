import React, { useState } from "react";
import Slider from "react-slick";
import "./App.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import car1 from "./images/car1.jpg";
import car2 from "./images/car2.jpg";
import car3 from "./images/car3.jpg";
import HeroSection from "./HeroSection"; // ✅ Import new Hero section
import LuxurySection from "./LuxurySection";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Reviews data
  const reviews = [
    { id: 1, name: "Ali Khan", text: "Great service! The car was clean and in perfect condition." },
    { id: 2, name: "Sarah Ahmed", text: "Affordable prices and friendly support team." },
    { id: 3, name: "John Smith", text: "Smooth booking process and quick delivery." },
    { id: 4, name: "Emma Watson", text: "Best rental experience I’ve ever had." },
    { id: 5, name: "David Lee", text: "Excellent variety of cars, highly recommended." },
    { id: 6, name: "Maria Gonzalez", text: "Quick and easy, will definitely rent again!" },
  ];

  // Carousel settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">AutoGo</div>
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li>Home</li>
          <li>Cars</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <HeroSection />  {/* ✅ Now using our separate component */}

      {/* Features Section */}
      <section className="features">
        <div className="feature">
          <h3>Wide Selection</h3>
          <p>Economy, luxury, and everything in between.</p>
        </div>
        <div className="feature">
          <h3>Best Prices</h3>
          <p>Save money with our affordable rental deals.</p>
        </div>
        <div className="feature">
          <h3>24/7 Support</h3>
          <p>We’re always here to assist you.</p>
        </div>
      </section>

      {/* Cars Grid */}
      <section className="cars">
        <h2>Popular Cars</h2>
        <div className="car-grid">
          <div className="car-card">
            <img src={car1} alt="Car" />
            <h3>BMW X5</h3>
            <p>$90 / day</p>
            <button className="btn">Rent Now</button>
          </div>
          <div className="car-card">
            <img src={car2} alt="Car" />
            <h3>Audi A6</h3>
            <p>$70 / day</p>
            <button className="btn">Rent Now</button>
          </div>
          <div className="car-card">
            <img src={car3} alt="Car" />
            <h3>Toyota Corolla</h3>
            <p>$50 / day</p>
            <button className="btn">Rent Now</button>
          </div>
        </div>
      </section>
      
        <LuxurySection />

      {/* Reviews Carousel */}
      <section className="reviews">
        <h2>What Our Customers Say</h2>
        <Slider {...settings}>
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <p>"{review.text}"</p>
              <h4>- {review.name}</h4>
            </div>
          ))}
        </Slider>
      </section>

      {/* Contact Form */}
      <section className="contact">
        <h2>Contact Us</h2>
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="4" required></textarea>
          <button className="btn">Send</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 AutoGo. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
