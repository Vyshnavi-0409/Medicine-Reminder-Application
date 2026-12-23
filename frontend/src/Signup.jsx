
import { useState } from "react";
import "./Login.css";

function Signup({ onSignup, onBack }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    onSignup(name, email, password);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-icon">💜</div>

        <h1>Create Account</h1>
        <p>Join Medicine Reminder today!</p>

        <form onSubmit={handleSignup}>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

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
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit">Create Account →</button>
        </form>

        <p className="signup-text">
          Already have an account?{" "}
          <span onClick={onBack}>Login</span>
        </p>

        <div className="login-footer">
          💜 Stay Healthy, Stay Happy!
        </div>
      </div>
    </div>
  );
}

export default Signup;
