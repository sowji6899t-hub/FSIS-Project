import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import heroImg from "../assets/hero.avif";
import bg from "../assets/bg.jpg";
import "./Home.css";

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
    <div
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        minHeight: "100vh"
      }}
    >

      {/* Hero Section */}
      <div className="home-container">

        <div className="home-left">

          <span className="tagline">
            Smart Digital Learning Platform
          </span>

          <h1>
            Improve Communication <br />
            Between <span className="highlight">Faculty</span> & <span className="highlight">Students</span>
          </h1>

          <p>
            Faculty Student Interaction System helps students and faculty
            communicate easily, manage assignments, share announcements
            and improve academic collaboration.
          </p>

          {/* Buttons */}
          <div className="home-buttons">
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/register" className="register-btn">
              New User
            </Link>
          </div>

        </div>

        <div className="home-right">
          <img src={heroImg} alt="Student Learning" />
        </div>

      </div>

      {/* Benefits Custom Slider Section */}
      <div className="benefits-slider-section">
        <h2>Benefits of Faculty - Student Interaction System</h2>

        <div className="custom-slider-container">
          {sliderData.map((slide, index) => (
            <div
              key={index}
              className={`slider-item ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="slider-overlay">
                <h3>{slide.title}</h3>
                <p>{slide.description}</p>
              </div>
            </div>
          ))}

          {/* Controls */}
          <button className="slider-nav-btn prev-btn" onClick={prevSlide}>&#10094;</button>
          <button className="slider-nav-btn next-btn" onClick={nextSlide}>&#10095;</button>

          {/* Pagination Dots */}
          <div className="slider-pagination">
            {sliderData.map((_, i) => (
              <span
                key={i}
                className={`pagination-dot ${i === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(i)}
              ></span>
            ))}
          </div>
        </div>
      </div>

      {/* Benefits Grid Section */}
      <div className="choose-us-section">
        <h2>
          “Why is a faculty–student interaction system important for students’ future education and development of intelligence?"
        </h2>


        <div className="features-grid">
          {/* Card 1 */}
          <div className="feature-card">
            <div className="feat-img mock-img-1"></div>
            <h4>Conceptual Videos</h4>
            <p>Our 1000+ hours of interactive video lessons, starting from the very basics to the advanced level, ensure you learn everything in detail.</p>
          </div>

          {/* Card 2 */}
          <div className="feature-card">
            <div className="feat-img mock-img-2"></div>
            <h4>Extensive Practice Questions</h4>
            <p>Our subject experts have made intensive research on various question patterns to segregate them based on difficulty level for comprehensive learning.</p>
          </div>

          {/* Card 3 */}
          <div className="feature-card">
            <div className="feat-img mock-img-3"></div>
            <h4>Meaningful Analytics</h4>
            <p>The platform uses analytics to identify the reason behind your mistakes and leads to actionable insights to help you work on weak areas.</p>
          </div>

          {/* Card 4 */}
          <div className="feature-card">
            <div className="feat-img mock-img-4"></div>
            <h4>Master Difficult Concepts</h4>
            <p>Struggling with a difficult subject? No problem! Use our Ask-a-tutor messaging feature for personalized explanations from faculty.</p>
          </div>

          {/* Card 5 */}
          <div className="feature-card">
            <div className="feat-img mock-img-5"></div>
            <h4>Identify Common Traps</h4>
            <p>Identifying common mistakes is built into our platform's review process so students learn to recognize them early on in their evaluation.</p>
          </div>

          {/* Card 6 */}
          <div className="feature-card">
            <div className="feat-img mock-img-6"></div>
            <h4>Optimise Your Study Time</h4>
            <p>The system maximizes efficiency by ensuring that you spend time mastering relevant content and organizing your academic flow properly.</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;