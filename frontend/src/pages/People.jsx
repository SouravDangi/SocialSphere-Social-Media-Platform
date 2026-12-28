import React, { useState } from "react";
import Avatar from "../components/Avatar";
import { ChatIcon } from "../components/icons";

export default function People({ users, me, setMe, api, run, onMessage }) {
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState("");

  const visible = users.filter((u) =>
    (u.username + " " + (u.bio || "")).toLowerCase().includes(query.trim().toLowerCase())
  );

  const toggleFollow = (u) =>
    run(async () => {
      setBusyId(u._id);
      try {
        await api("/users/" + u._id + "/follow", "POST");
        setMe(await api("/me"));
      } finally {
        setBusyId("");
      }
    })();

  return (
    <div className="people">
      <input
        className="search-input"
        type="search"
        placeholder="Search people…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search people"
      />
      {visible.length === 0 ? (
        <div className="card empty-state">
          <h2>{users.length ? "No one matches that search" : "No people yet"}</h2>
          <p>{users.length ? "Try a different name." : "When more people join SocialSphere, they will show up here."}</p>
        </div>
      ) : (
        visible.map((u) => {
          const following = me?.following?.includes(u._id);
          return (
            <div className="card person" key={u._id}>
              <Avatar name={u.username} size={48} />
              <div className="person-main">
                <b>{u.username}</b>
                <small>@{u.username}</small>
                {u.bio && <p>{u.bio}</p>}
              </div>
              <div className="person-actions">
                <button
                  className={following ? "btn-soft" : "btn-primary"}
                  disabled={busyId === u._id}
                  onClick={() => toggleFollow(u)}
                >
                  {following ? "Following" : "Follow"}
                </button>
                <button className="btn-soft icon-label" onClick={() => onMessage(u._id)}>
                  <ChatIcon /> <span>Message</span>
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
