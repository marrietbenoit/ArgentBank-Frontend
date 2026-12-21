import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../redux/authSlice";

function SignIn() {
  // Local form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  // Redux hooks
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);

  // Navigation hook
  const navigate = useNavigate();

 // Handle the login form submission
async function handleSubmit(event) {
  event.preventDefault()

  try {
    const { token } = await dispatch(
      login({ email, password })
    ).unwrap()

    // Remove any previously stored token
    localStorage.removeItem('token')
    sessionStorage.removeItem('token')

    // Store the token according to the user's preference
    if (rememberMe) {
      localStorage.setItem('token', token)
    } else {
      sessionStorage.setItem('token', token)
    }

    navigate('/profile')
  } catch {
    // The error is already handled by Redux
  }
}
  return (
    <main className="main bg-dark">
      <section className="sign-in-content">
        {/* User icon and page title */}
        <i className="fa fa-user-circle sign-in-icon" aria-hidden="true"></i>

        <h1>Sign In</h1>

        {/* Login form */}
        <form onSubmit={handleSubmit}>
          {/* Email input */}
          <div className="input-wrapper">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          {/* Password input */}
          <div className="input-wrapper">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {/* Remember me option */}
          <div className="input-remember">
            <input
              type="checkbox"
              id="remember-me"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <label htmlFor="remember-me">Remember me</label>
          </div>
          {/* Display authentication errors */}
          {error && (
            <p className="sign-in-error" role="alert">
              {error}
            </p>
          )}

          {/* Submit login form */}
          <button type="submit" className="sign-in-button" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default SignIn;
