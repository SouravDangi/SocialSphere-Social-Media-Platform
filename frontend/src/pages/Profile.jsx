import React from "react";
import Avatar from "../components/Avatar";
export default function Profile({ me, setMe, api, run }) {
  const save = run(async (e) => {
    e.preventDefault();
    setMe(await api("/me", "PATCH", { bio: new FormData(e.target).get("bio") }));
  });
  return (
    <form className="card" onSubmit={save}>
      <header>
        <Avatar name={me.username} />
        <div><b>{me.username}</b><small>{me.email}</small></div>
      </header>
      <textarea name="bio" defaultValue={me.bio} />
      <button>Save profile</button>
    </form>
  );
}
