import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaEye, FaEyeSlash, FaUserGraduate, FaChalkboardTeacher, FaArrowLeft } from "react-icons/fa";
import "./Login.css";

function Login() {
  const [loginRole, setLoginRole] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const [publicNotifs, setPublicNotifs] = useState([]);

  useEffect(() => {
    const fetchPublicNotifs = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/public-notifications");
        if (res.ok) {
          const data = await res.json();
          setPublicNotifs(data);
        }
      } catch (err) {
        console.error("Public notifications fetch failed");
      }
    };
    fetchPublicNotifs();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role: loginRole }) 
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Invalid Email or Password ❌");
        return;
      }

      if (remember) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
      } else {
        sessionStorage.setItem("token", data.token);
        sessionStorage.setItem("user", JSON.stringify(data.user));
      }

      alert(`Login Successful as ${loginRole === 'faculty' ? 'Faculty/Admin' : 'Student'} ✅`);
      navigate("/dashboard");
    } catch (error) {
      alert("Server error. Ensure backend is running.");
    }
  };

  const getRoleTitle = () => loginRole === "faculty" ? "Faculty & Admin Portal" : "Student Portal";

  return (
    <div className="login-page">
      <div className="login-header">
          <h1 className="login-title-main">
              Welcome to <span>FSIS Portal</span>
          </h1>
          <p className="login-subtitle-main">
              A complete platform to manage your academic profile seamlessly.
          </p>
      </div>

      <div className="auth-container">
        
        {/* Left Side Gradient Info (Similar to Contact Us) */}
        <div className="auth-info">
            <h3>Login Access</h3>
            <p>Access your personalized dashboard to interact, learn, and grow.</p>
            <div className="info-items">
                <div className="info-item">
                    <span className="info-icon">📚</span>
                    <p>Course Management & Resources</p>
                </div>
                <div className="info-item">
                    <span className="info-icon">📊</span>
                    <p>Track Academic Progress Daily</p>
                </div>
                <div className="info-item">
                    <span className="info-icon">💬</span>
                    <p>Instant Faculty-Student Connect</p>
                </div>
            </div>

            {publicNotifs.length > 0 && (
              <div style={{ marginTop: '30px', padding: '15px', background: 'rgba(255,255,255,0.1)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)' }}>
                <h4 style={{ margin: '0 0 10px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.8, color: 'white' }}>Latest Updates</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {publicNotifs.map(n => (
                    <div key={n._id} style={{ fontSize: '13px', background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '8px', color: 'white' }}>
                      <strong style={{ display: 'block', marginBottom: '2px' }}>{n.title}</strong>
                      <p style={{ margin: 0, opacity: 0.8, fontSize: '12px' }}>{n.content.substring(0, 80)}{n.content.length > 80 ? '...' : ''}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
        </div>

        {/* Right Side Form Wrapper */}
        <div className="auth-form-wrapper">

          {/* ROLE SELECTION VIEW */}
          {!loginRole && (
            <div className="role-selection-view">
              <h2 className="login-title">Select Role</h2>
              <p className="selection-subtitle">Please select your access tier to continue.</p>

              <div className="role-cards-container">
                <div className="role-card" onClick={() => setLoginRole("faculty")}>
                  <div className="role-icon-wrapper faculty-icon">
                    <FaChalkboardTeacher />
                  </div>
                  <h3>Faculty Login</h3>
                  <p>Access administration, grading, and academic materials.</p>
                </div>

                <div className="role-card" onClick={() => setLoginRole("student")}>
                  <div className="role-icon-wrapper student-icon">
                    <FaUserGraduate />
                  </div>
                  <h3>Student Login</h3>
                  <p>Access your courses, assignments, and personal portal.</p>
                </div>
              </div>
            </div>
          )}

          {/* LOGIN FORM VIEW */}
          {loginRole && (
            <form className="login-form-view" onSubmit={handleLogin}>
              <button
                type="button"
                className="back-to-roles"
                onClick={() => {
                  setLoginRole(null);
                  setEmail("");
                  setPassword("");
                }}
              >
                <FaArrowLeft /> Back to Role Selection
              </button>

              <h2 className="login-title">{getRoleTitle()}</h2>
              <p className="login-subtitle">Secure access for authenticated users.</p>

              <div className="input-group">
                <input
                  type="email"
                  placeholder="Enter your institutional email"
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

              <button type="submit" className={`login-submit-btn`}>
                Login as {loginRole === "faculty" ? "Faculty" : "Student"}
              </button>

              <p className="register-link">
                Don't have an account? <Link to="/register">Register here</Link>
              </p>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}

export default Login;