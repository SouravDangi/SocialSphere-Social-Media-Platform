import React, { useState } from "react";
import Avatar from "../components/Avatar";

export default function Profile({ me, setMe, api, run, users }) {
  const [bio, setBio] = useState(me.bio || "");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  const followers = users?.filter((u) => u.following?.includes(me._id)).length;

  const save = run(async (e) => {
    e.preventDefault();
    setBusy(true);
    setSaved(false);
    try {
      setMe(await api("/me", "PATCH", { bio: new FormData(e.target).get("bio") }));
      setSaved(true);
    } finally {
      setBusy(false);
    }
  });

  return (
    <div className="profile">
      <section className="card profile-head">
        <Avatar name={me.username} size={76} ring />
        <h2>{me.username}</h2>
        <small>@{me.username} · {me.email}</small>
        {me.bio && <p className="profile-bio">{me.bio}</p>}
        <div className="profile-stats">
          <div><b>{me.following?.length ?? 0}</b><span>Following</span></div>
          {typeof followers === "number" && (
            <div><b>{followers}</b><span>Followers</span></div>
          )}
        </div>
      </section>

      <form className="card profile-edit" onSubmit={save}>
        <label htmlFor="bio">Bio</label>
        <textarea
          id="bio"
          name="bio"
          rows={3}
          maxLength={160}
          placeholder="Tell people a little about yourself…"
          value={bio}
          onChange={(e) => { setBio(e.target.value); setSaved(false); }}
        />
        <div className="composer-bar">
          <span className="char-count">{bio.length}/160</span>
          {saved && <span className="saved-note">Saved</span>}
          <button className="btn-primary" disabled={busy}>{busy ? "Saving…" : "Save profile"}</button>
        </div>
      </form>
    </div>
  );
}
