import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import hero from "../assets/register-hero.jpg";
import "./Register.css";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    rollNumber: "",
    department: "",
    passoutYear: "",
    section: "",
    phone: "",
    role: "student"
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.username,
          email: formData.email,
          password: formData.password,
          role: formData.role,
          department: formData.department
        })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Registration Failed ❌");
        return;
      }

      alert("Successfully Registered ✅");

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (error) {
      alert("Server error. Ensure backend is running.");
    }
  };

  return (

    <div className="register-container">

      {/* LEFT FORM */}
      <div className="form-side">

        <h2 className="title">Student Register Form</h2>

        <form className="form-box" onSubmit={handleSubmit}>

          <input
            type="text"
            name="username"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="rollNumber"
            placeholder="Roll Number"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="department"
            placeholder="Department"
            onChange={handleChange}
            required
          />

          <select
            name="passoutYear"
            onChange={handleChange}
            required
          >
            <option value="">Passout Year</option>
            <option>2023</option>
            <option>2024</option>
            <option>2025</option>
            <option>2026</option>
          </select>

          <input
            type="text"
            name="section"
            placeholder="Section"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
            required
          />

          <button type="submit" className="register-btn">
            Register
          </button>

          <p>
            Already have account? <Link to="/login">Login</Link>
          </p>

        </form>

      </div>

      {/* RIGHT IMAGE */}
      <div
        className="image-side"
        style={{ backgroundImage: `url(${hero})` }}
      ></div>

    </div>

  );
}

export default Register;