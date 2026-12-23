import { useState } from "react";
import "./Login.css";

function Login({ onLogin, onSignupClick }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-icon">💊</div>

        <h1>Medicine Reminder</h1>
        <p>Welcome Back! Please login to continue.</p>

        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        <div className="signup-text">
          Don't have an account?
          <span onClick={onSignupClick}> Sign Up</span>
        </div>

        <div className="login-footer">
          💜 Stay Healthy, Stay Happy!
        </div>

      </div>
    </div>
  );
}

export default Login;