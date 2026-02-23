import { useState } from "react";
import { signUp, signIn, signOutUser } from "../firebase";

function Auth({ user, onAuthChange }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await signUp(email, password);
      setEmail("");
      setPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await signIn(email, password);
      setEmail("");
      setPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    setError("");
    setIsLoading(true);
    try {
      await signOutUser();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (user) {
    return (
      <div className="auth-container">
        <div className="user-info">
          <span>Welcome, {user.email}</span>
          <button
            onClick={handleSignOut}
            disabled={isLoading}
            className="signout-btn"
          >
            {isLoading ? "Signing out..." : "Sign Out"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>{isSigningUp ? "Create Account" : "Sign In"}</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={isSigningUp ? handleSignUp : handleSignIn}>
          <div className="form-group">
            <label htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          <button type="submit" disabled={isLoading} className="auth-btn">
            {isLoading
              ? isSigningUp
                ? "Creating..."
                : "Signing in..."
              : isSigningUp
                ? "Sign Up"
                : "Sign In"}
          </button>
        </form>
        <p className="auth-toggle">
          {isSigningUp
            ? "Already have an account? "
            : "Don't have an account? "}
          <button
            type="button"
            onClick={() => {
              setIsSigningUp(!isSigningUp);
              setError("");
            }}
            className="toggle-btn"
          >
            {isSigningUp ? "Sign In" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Auth;
