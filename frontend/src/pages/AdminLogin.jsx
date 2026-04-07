import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash, FaArrowLeft } from "react-icons/fa";
import "./Login.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Pass generic info, actual role is determined by the backend token
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Invalid Email or Password ❌");
        return;
      }

      // Ensure only admins can use this portal
      if (data.user.role !== 'admin') {
        alert("Access denied. You do not have administration privileges.");
        return;
      }

      if (remember) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
      } else {
        sessionStorage.setItem("token", data.token);
        sessionStorage.setItem("user", JSON.stringify(data.user));
      }

      alert(`Login Successful as Admin ✅`);
      navigate("/dashboard");
    } catch (error) {
      alert("Server error. Ensure backend is running.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-header">
        <h1 className="login-title-main">
          Admin <span>Secure Portal</span>
        </h1>
        <p className="login-subtitle-main">
          Secure administration environment for authorized personnel.
        </p>
      </div>

      <div className="auth-container">

        {/* Left Side Gradient Info */}
        <div className="auth-info">
          <h3>Administrator Access</h3>
          <p>Access system settings, manage users, and oversee all portal activities securely.</p>
          <div className="info-items">
            <div className="info-item">
              <span className="info-icon">🛡️</span>
              <p>Secured Environment</p>
            </div>
            <div className="info-item">
              <span className="info-icon">⚙️</span>
              <p>System Management</p>
            </div>
            <div className="info-item">
              <span className="info-icon">👥</span>
              <p>User Administration</p>
            </div>
          </div>
        </div>

        {/* Right Side Form Wrapper */}
        <div className="auth-form-wrapper">

          <form className="login-form-view" onSubmit={handleLogin}>
            <button
              type="button"
              className="back-to-roles"
              onClick={() => navigate("/")}
            >
              <FaArrowLeft /> Back to Home
            </button>

            <h2 className="login-title">Administrator Login</h2>
            <p className="login-subtitle">Please enter your admin credentials.</p>

            <div className="input-group">
              <input
                type="email"
                placeholder="Enter admin email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group password-field">
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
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
            </div>

            <div className="login-options">
              <label className="remember-me">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span>Remember Me</span>
              </label>

              <Link to="/forgot-password" className="forgot-link">
                Forgot Password?
              </Link>
            </div>

            <button type="submit" className="login-submit-btn admin">
              Login as Administrator
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
