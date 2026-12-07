function SignIn() {
  return (
    <main className="main bg-dark">
      <section className="sign-in-content">

        {/* User icon and page title */}
        <i
          className="fa fa-user-circle sign-in-icon"
          aria-hidden="true"
        ></i>

        <h1>Sign In</h1>

        {/* Login form */}
        <form onSubmit={(event) => event.preventDefault()}>

          {/* Email input */}
          <div className="input-wrapper">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="username"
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
              required
            />
          </div>

          {/* Remember me option */}
          <div className="input-remember">
            <input type="checkbox" id="remember-me" />
            <label htmlFor="remember-me">Remember me</label>
          </div>

          {/* Submit login form */}
          <button type="submit" className="sign-in-button">
            Sign In
          </button>

        </form>
      </section>
    </main>
  )
}

export default SignIn