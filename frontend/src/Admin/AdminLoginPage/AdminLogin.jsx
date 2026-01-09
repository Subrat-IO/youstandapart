import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./AdminLogin.module.css";
import Logo from "../../assets/Logos/Logo.png";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError(""); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Basic validation
    if (!formData.email || !formData.password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address");
      setLoading(false);
      return;
    }

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // TODO: Replace with actual API call
      // const response = await fetch('/api/admin/login', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });

      // For demo purposes - accept any email/password
      if (formData.email && formData.password) {
        // Store auth token (replace with actual token from API)
        if (rememberMe) {
          localStorage.setItem("adminToken", "demo-token-123");
          localStorage.setItem("adminEmail", formData.email);
        } else {
          sessionStorage.setItem("adminToken", "demo-token-123");
        }

        // Navigate to admin dashboard
        navigate("/admin");
      } else {
        setError("Invalid credentials");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleBackToHome = () => {
    navigate("/");
  };

  return (
    <div className={styles.loginContainer}>
      {/* Left Section - Branding */}
      <div className={styles.leftSection}>
        <div className={styles.brandingContent}>
          <img src={Logo} alt="NeuroAlchemy" className={styles.brandLogo} />
          <h1 className={styles.brandTitle}>NeuroAlchemy</h1>
          <p className={styles.brandSubtitle}>Admin Portal</p>
          <div className={styles.brandDescription}>
            <p>
              Manage your courses, students, and instructors all in one powerful
              platform.
            </p>
          </div>
          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>📊</span>
              <span>Analytics Dashboard</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>👥</span>
              <span>User Management</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>🎓</span>
              <span>Course Control</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - Login Form */}
      <div className={styles.rightSection}>
        <button className={styles.backButton} onClick={handleBackToHome}>
          <span>←</span> Back to Home
        </button>

        <div className={styles.loginBox}>
          <div className={styles.loginHeader}>
            <h2 className={styles.loginTitle}>Admin Login</h2>
            <p className={styles.loginSubtitle}>
              Sign in to access the admin dashboard
            </p>
          </div>

          {error && (
            <div className={styles.errorAlert}>
              <span className={styles.errorIcon}>⚠️</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.loginForm}>
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                Email Address
              </label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon}>📧</span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="admin@neuroalchemy.com"
                  className={styles.input}
                  disabled={loading}
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="password" className={styles.label}>
                Password
              </label>
              <div className={styles.inputWrapper}>
                <span className={styles.inputIcon}>🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className={styles.input}
                  disabled={loading}
                />
                <button
                  type="button"
                  className={styles.togglePassword}
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex="-1"
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>

            <div className={styles.formOptions}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className={styles.checkbox}
                  disabled={loading}
                />
                <span>Remember me</span>
              </label>
              <Link to="/admin/forgot-password" className={styles.forgotLink}>
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className={styles.spinner}></span>
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className={styles.loginFooter}>
            <p className={styles.footerText}>
              Need help?{" "}
              <Link to="/support" className={styles.supportLink}>
                Contact Support
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
