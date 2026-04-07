import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

import About from "./About";
import Services from "./Services";

const sliderData = [
  {
    title: "Easy Communication",
    description: "Students can easily communicate with faculty to clarify doubts and discuss topics at any time.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1600"
  },
  {
    title: "Assignment Management",
    description: "Faculty can upload assignments and students can submit them online in a simple and organized way.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1600"
  },
  {
    title: "Enhancement to Better Learning",
    description: "This system improves interaction between faculty and students and creates a better learning environment.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1600"
  },
  {
    title: "Instant Announcements",
    description: "Important academic updates and announcements can be shared quickly with all students directly.",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1600"
  }
];

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderData.length);
    }, 5000); // 5 sec autoplay
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % sliderData.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? sliderData.length - 1 : prev - 1));

  return (
    <div style={{ background: '#fff' }}>

      {/* Hero Slider Section */}
      <div className="custom-slider-container fade-in" style={{ width: '100%', maxWidth: '100%', height: '85vh', borderRadius: '0', boxShadow: 'none' }}>
        {sliderData.map((slide, index) => (
          <div
            key={index}
            className={`slider-item ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="slider-overlay" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 10%', background: 'linear-gradient(to right, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.4) 50%, rgba(0,0,0,0.1) 100%)' }}>
              <h1 style={{ fontSize: '56px', margin: '0 0 20px 0', textShadow: '2px 2px 4px rgba(0,0,0,0.6)', maxWidth: '900px' }}>
                <span className="highlight">Faculty & Student</span><br />
                {slide.title}
              </h1>
              <p style={{ fontSize: '22px', maxWidth: '750px', margin: '0 0 40px 0', lineHeight: '1.6', textShadow: '1px 1px 3px rgba(0,0,0,0.6)' }}>
                {slide.description}
              </p>

              <div style={{ display: 'flex', gap: '20px', justifyContent: 'flex-start' }}>
                <Link to="/register" className="register-btn" style={{ border: '2px solid #fff', color: '#fff', boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '10px 24px', width: 'fit-content', borderRadius: '30px', fontWeight: 'bold' }} onMouseEnter={(e) => { e.target.style.background = '#fff'; e.target.style.color = '#333'; }} onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#fff'; }}>New User</Link>
              </div>
            </div>
          </div>
        ))}

        {/* Controls */}
        <button className="slider-nav-btn prev-btn" onClick={prevSlide}>&#10094;</button>
        <button className="slider-nav-btn next-btn" onClick={nextSlide}>&#10095;</button>

        {/* Pagination Dots */}
        <div className="slider-pagination" style={{ bottom: '40px' }}>
          {sliderData.map((_, i) => (
            <span
              key={i}
              className={`pagination-dot ${i === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(i)}
            ></span>
          ))}
        </div>
      </div>

      <div id="about-section">
        <About />
      </div>

      <div id="services-section">
        <Services />
      </div>

    </div>
  );
}

export default Home;