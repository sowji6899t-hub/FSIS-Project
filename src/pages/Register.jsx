import { Link } from "react-router-dom";
import { useState } from "react";
import bg from "../assets/register-bg.jpg";
import "./Register.css";

function Register() {

  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    rollNumber: "",
    employeeId: "",
    department: "",
    year: "",
    section: "",
    designation: "",
    phone: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div
      className="register-page"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="form-container">
        <h2 className="register-title">Register</h2>

        <input
          type="text"
          name="username"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        {/* Role Selection */}
        <select
          name="role"
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">Select Role</option>
          <option value="student">Student</option>
          <option value="faculty">Faculty</option>
        </select>

        {/* Student Fields */}
        {role === "student" && (
          <>
            <input
              type="text"
              name="rollNumber"
              placeholder="Roll Number"
              onChange={handleChange}
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              onChange={handleChange}
            />

            <input
              type="text"
              name="year"
              placeholder="Year (1st / 2nd / 3rd)"
              onChange={handleChange}
            />

            <input
              type="text"
              name="section"
              placeholder="Section"
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
            />
          </>
        )}

        {/* Faculty Fields */}
        {role === "faculty" && (
          <>
            <input
              type="text"
              name="employeeId"
              placeholder="Employee ID"
              onChange={handleChange}
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              onChange={handleChange}
            />

            <input
              type="text"
              name="designation"
              placeholder="Designation"
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
            />
          </>
        )}

        {/* Password */}
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <input
          type={showPassword ? "text" : "password"}
          name="confirmPassword"
          placeholder="Confirm Password"
          onChange={handleChange}
        />

        <button className="submit-btn">Submit</button>

        <p className="login-text">
          Already have an account?{" "}
          <Link to="/login" className="login-link">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;