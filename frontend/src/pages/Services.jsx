import React from "react";
import "./Services.css";

function Services() {

    return (

        <div className="services-page">

            <h1 className="services-title">
                Our <span>Services</span>
            </h1>

            <div className="services-grid">

                <div className="service-card">
                    <h3>Communication</h3>
                    <p>Students can interact with faculty members easily through the system.</p>
                </div>

                <div className="service-card">
                    <h3>Assignments</h3>
                    <p>Faculty can upload assignments and students can submit them online.</p>
                </div>

                <div className="service-card">
                    <h3>Announcements</h3>
                    <p>Important announcements can be shared instantly with students.</p>
                </div>

                <div className="service-card">
                    <h3>File Upload</h3>
                    <p>Study materials and files can be uploaded and accessed anytime.</p>
                </div>

                <div className="service-card">
                    <h3>Attendance</h3>
                    <p>Faculty can manage and track student attendance easily.</p>
                </div>

                <div className="service-card">
                    <h3>Chat System</h3>
                    <p>Real-time chat helps students ask questions and get quick responses.</p>
                </div>

            </div>

        </div>

    );

}

export default Services;