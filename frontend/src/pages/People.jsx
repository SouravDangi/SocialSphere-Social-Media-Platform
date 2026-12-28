import React from "react";
import Avatar from "../components/Avatar";
export default function People({ users, me, setMe, api, run, onMessage }) {
  return users.map((u) => (
    <div className="card" key={u._id}>
      <header>
        <Avatar name={u.username} />
        <b>{u.username}</b>
      </header>
      <p>{u.bio}</p>
      <div className="actions">
        <button onClick={run(async () => {
          await api("/users/" + u._id + "/follow", "POST");
          setMe(await api("/me"));
        })}>
          {me?.following.includes(u._id) ? "Unfollow" : "Follow"}
        </button>
        <button className="soft" onClick={() => onMessage(u._id)}>Message</button>
      </div>
    </div>
  ));
}
