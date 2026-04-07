import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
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
    <div className="login-page">
      <div className="login-header">
          <h1 className="login-title-main">
              Join <span>FSIS Portal</span>
          </h1>
          <p className="login-subtitle-main">
              Register now to start managing your academic profile seamlessly.
          </p>
      </div>

      <div className="auth-container">
        
        {/* Left Side Gradient Info */}
        <div className="auth-info">
            <h3>Student Registration</h3>
            <p>Create your new account to access the dashboard and stay connected.</p>
            <div className="info-items">
                <div className="info-item">
                    <span className="info-icon">📝</span>
                    <p>Fast & Secure Registration</p>
                </div>
                <div className="info-item">
                    <span className="info-icon">🌐</span>
                    <p>Access Institution Updates</p>
                </div>
                <div className="info-item">
                    <span className="info-icon">📞</span>
                    <p>Get Support Anytime</p>
                </div>
            </div>
        </div>

        {/* Right Side Form Wrapper */}
        <div className="auth-form-wrapper">

          <h2 className="login-title">Create Account</h2>
          <p className="login-subtitle">Please fill out the form carefully.</p>

          <form className="register-form-view" onSubmit={handleSubmit}>

            <div className="form-row">
              <div className="input-group">
                <input
                  type="text"
                  name="username"
                  placeholder="Full Name"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="input-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="input-group">
                <input
                  type="text"
                  name="rollNumber"
                  placeholder="Roll Number"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="input-group">
                <input
                  type="text"
                  name="department"
                  placeholder="Department"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="input-group">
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
              </div>
              <div className="input-group">
                <input
                  type="text"
                  name="section"
                  placeholder="Section"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="input-group">
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="input-group">
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" className="login-submit-btn" style={{marginTop: '10px'}}>
              Register
            </button>

            <p className="register-link">
              Already have an account? <Link to="/login">Login here</Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;