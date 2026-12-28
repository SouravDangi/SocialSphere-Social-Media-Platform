import React, { useState } from "react";
import { LogoMark } from "../components/icons";

export default function Login({ api, run, error, onToken }) {
  const [mode, setMode] = useState("login");
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const submit = run(async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    if (mode === "login") delete body.username;
    setBusy(true);
    try {
      const r = await api("/" + mode, "POST", body);
      onToken(r.token);
    } finally {
      setBusy(false);
    }
  });

  return (
    <main className="login">
      <section className="login-hero">
        <div className="brand brand-large"><LogoMark size={44} /> <span>SocialSphere</span></div>
        <h1>Your people.<br />Your stories.</h1>
        <p>Posts, reels, stories and messages — one simple place to stay close to the people who matter.</p>
        <ul className="login-points">
          <li>Share posts, reels and stories</li>
          <li>Follow people and see their updates</li>
          <li>Message in real time</li>
        </ul>
      </section>

      <section className="card login-card">
        <div className="segmented login-tabs" role="group" aria-label="Account">
          <button type="button" className={mode === "login" ? "seg active" : "seg"} onClick={() => setMode("login")}>
            Log in
          </button>
          <button type="button" className={mode === "register" ? "seg active" : "seg"} onClick={() => setMode("register")}>
            Create account
          </button>
        </div>
        <form onSubmit={submit}>
          {mode === "register" && (
            <label className="field">
              <span>Username</span>
              <input name="username" placeholder="Pick a username" autoComplete="username" required />
            </label>
          )}
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
          </label>
          <label className="field">
            <span>Password</span>
            <span className="password-row">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Your password"
                autoComplete={mode === "register" ? "new-password" : "current-password"}
                required
              />
              <button type="button" className="btn-soft small" onClick={() => setShowPassword((v) => !v)}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </span>
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn-primary btn-block" disabled={busy}>
            {busy ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}
          </button>
        </form>
        <p className="login-note">
          {mode === "login" ? "New here? Switch to Create account above." : "Already have an account? Switch to Log in above."}
        </p>
      </section>
    </main>
  );
}
