import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import loginHero from "../assets/login-hero.avif";
import "./Login.css";

function FacultyLogin() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Assume backend relies on email/password, or if they have a role check clarify here
        body: JSON.stringify({ email, password, role: "faculty" })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Invalid Faculty Email or Password ❌");
        return;
      }

      if (remember) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
      } else {
        sessionStorage.setItem("token", data.token);
        sessionStorage.setItem("user", JSON.stringify(data.user));
      }

      alert("Faculty Login Successful ✅");
      navigate("/dashboard");
    } catch (error) {
      alert("Server error. Ensure backend is running.");
    }
  };

  return (

    <div className="login-container">

      <div className="login-form-side">

        <div className="form-container">

          <h1 className="welcome-heading">
            <span>Faculty Portal</span>
          </h1>

          <h2 className="login-title">Faculty Login</h2>

          <input
            type="email"
            placeholder="Enter Faculty Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="password-field">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <span
              className="toggle-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>

          </div>

          <div className="login-options">

            <label className="remember-me">
              <input
                type="checkbox"
                onChange={(e) => setRemember(e.target.checked)}
              />
              <span>Remember Me</span>
            </label>

            <Link to="/forgot-password" className="forgot-link">
              Forgot Password?
            </Link>

          </div>

          <button onClick={handleLogin}>Login as Faculty</button>

          <p className="register-link">
            Are you a student? <Link to="/login">Student Login</Link>
          </p>

        </div>

      </div>

      <div
        className="login-image"
        style={{ backgroundImage: `url(${loginHero})` }}
      ></div>

    </div>

  );
}

export default FacultyLogin;
