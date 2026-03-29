import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import loginHero from "../assets/login-hero.jpg";
import "./Login.css";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = () => {

    const storedUser = JSON.parse(localStorage.getItem("user")); // 🔥 add chesanu

    if (!storedUser) {
      alert("Please register first ❌");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {

      if (remember) {
        localStorage.setItem("token", "dummy-token");
      } else {
        sessionStorage.setItem("token", "dummy-token");
      }

      alert("Login Successful ✅");

      navigate("/dashboard");

    } else {
      alert("Invalid Email or Password ❌");
    }
  };

  return (

    <div className="login-container">

      <div className="login-form-side">

        <div className="form-container">

          <h1 className="welcome-heading">
            <span>Welcome to FSIS Portal!</span>
          </h1>

          <h2 className="login-title">Login</h2>

          <input
            type="email"
            placeholder="Enter Email"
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

          <button onClick={handleLogin}>Login</button>

          <p className="register-link">
            Don't have account? <Link to="/register">Register</Link>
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

export default Login;