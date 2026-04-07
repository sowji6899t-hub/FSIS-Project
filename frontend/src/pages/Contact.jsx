import React from "react";
import "./Contact.css";

function Contact() {
    return (
        <div className="contact-page">
            <div className="contact-header">
                <h1 className="contact-title">
                    Get In <span>Touch</span>
                </h1>
                <p className="contact-subtitle">
                    We'd love to hear from you. Our friendly team is always here to chat.
                </p>
            </div>

            <div className="contact-container">
                <div className="contact-info">
                    <h3>Contact Information</h3>
                    <p>Fill up the form and our Team will get back to you within 24 hours.</p>
                    <div className="info-items">
                        <div className="info-item">
                            <span className="info-icon">📍</span>
                            <p>123 University Avenue, Tech City, 10010</p>
                        </div>
                        <div className="info-item">
                            <span className="info-icon">📞</span>
                            <p>+1 (555) 123-4567</p>
                        </div>
                        <div className="info-item">
                            <span className="info-icon">✉️</span>
                            <p>support@fsis.edu</p>
                        </div>
                    </div>
                </div>

                <div className="contact-form-wrapper">
                    <form className="contact-form">
                        <div className="input-group">
                            <input type="text" placeholder="Your Name" required />
                        </div>
                        <div className="input-group">
                            <input type="email" placeholder="Your Email" required />
                        </div>
                        <div className="input-group">
                            <input type="text" placeholder="Subject" required />
                        </div>
                        <div className="input-group">
                            <textarea placeholder="Your Message" rows="5" required></textarea>
                        </div>
                        <button type="submit" className="submit-btn">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Contact;