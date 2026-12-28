import React from "react";
export default function Login({ api, run, error, onToken }) {
  const submit = run(async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    const r = await api("/" + e.nativeEvent.submitter.value, "POST", body);
    onToken(r.token);
  });
  return (
    <main className="login">
      <section className="hero">
        <h1>SocialSphere</h1>
        <p>Your people. Your stories.</p>
      </section>
      <form className="card" onSubmit={submit}>
        <input name="username" placeholder="Username (registration only)" />
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Password" required />
        <button value="login">Log in</button>
        <button value="register" className="soft">Register</button>
        {error && <p className="error">{error}</p>}
      </form>
    </main>
  );
}
