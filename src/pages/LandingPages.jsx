import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

const LandingPages = () => {
  const navigate = useNavigate();

  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [showAdminForm, setShowAdminForm] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLoginClick = () => {
    setShowLoginPopup(true);
    setShowAdminForm(false);
    setIsClosing(false);
    setEmail("");
    setPassword("");
    setError("");
  };

  const handleClosePopup = () => {
    setIsClosing(true);
    setTimeout(() => {
      setShowLoginPopup(false);
      setShowAdminForm(false);
      setIsClosing(false);
      setEmail("");
      setPassword("");
      setError("");
    }, 300);
  };

  const handleAdminSubmit = (e) => {
    e.preventDefault();

    if (email === "admin@foundu.com" && password === "admin123") {
      alert("Admin login successful!");
      handleClosePopup();
      navigate("/admin-dashboard");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <>
      <div className="full-width-wrapper">
        <header className="full-header">
          <div className="header-content">
            <div className="logo">FOUNDU</div>
            <div className="header-actions">
              <span className="lang">FAQ</span>
              <button className="login-btn" onClick={handleLoginClick}>
                Log In
              </button>
            </div>
          </div>
        </header>
      </div>

      {showLoginPopup && (
        <div
          className={`popup-overlay ${isClosing ? "closing" : ""}`}
          onClick={handleClosePopup}
        >
          <div
            className={`popup-container ${isClosing ? "closing" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="popup-header">
              <h2>Log in</h2>
              <button className="close-btn" onClick={handleClosePopup}>
                ×
              </button>
            </div>

            {!showAdminForm ? (
              <div className="login-options">
                <button className="office365-btn">
                  <span className="office-icon"></span>
                  Log in with Office 365
                </button>
                <button
                  className="admin-link"
                  onClick={() => setShowAdminForm(true)}
                >
                  Admin log in
                </button>
              </div>
            ) : (
              <form onSubmit={handleAdminSubmit}>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder="admin@foundu.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {error && <div className="error-message">{error}</div>}

                <button type="submit" className="submit-btn">
                  Log In
                </button>

                <button
                  type="button"
                  className="back-btn"
                  onClick={() => setShowAdminForm(false)}
                >
                  Back to Options
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default LandingPages;