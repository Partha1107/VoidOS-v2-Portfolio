import { useState } from "react";
import "../Ui/login.css";

export default function LoginPage({ onLogin }) {
  const [password, setPassword] = useState("");
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === "") {
      // You can implement actual password check here. 
      // For now, any input or just hitting enter works.
    }
    
    // Trigger exit animation
    setExiting(true);
    setTimeout(() => {
      setHidden(true);
      if (onLogin) onLogin();
    }, 800); // Wait for the fade/blur out
  };

  if (hidden) return null;

  return (
    <div className={`login-root ${exiting ? "exiting" : ""}`}>
      <div className="login-glass-panel">
        
        {/* User Avatar */}
        <div className="login-avatar">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="currentColor" />
          </svg>
        </div>
        
        <h2 className="login-username">root</h2>
        
        <form onSubmit={handleLogin} className="login-form">
          <div className="login-input-container">
            <input
              type="password"
              className="login-input"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
            />
            <button type="submit" className="login-submit-btn">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          <p className="login-hint">Hint: Just press Enter</p>
        </form>

      </div>
    </div>
  );
}
