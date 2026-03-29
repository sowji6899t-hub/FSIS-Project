import React from "react";
import "./Contact.css";

function Contact() {

return (

<div className="contact-page">

<h1 className="contact-title">
Contact <span>Us</span>
</h1>

<p className="contact-subtitle">
We would love to hear from you. Send us your queries.
</p>

<div className="contact-container">

<form className="contact-form">

<input type="text" placeholder="Your Name" required />

<input type="email" placeholder="Your Email" required />

<input type="text" placeholder="Subject" required />

<textarea placeholder="Your Message" rows="5"></textarea>

<button type="submit">Send Message</button>

</form>

</div>

</div>

);

}

export default Contact;