import React, { useState, useEffect } from "react";
export default function Notifications({ socket, api, run }) {
  const [notes, setNotes] = useState([]);
  const load = async () => setNotes(await api("/notifications"));
  useEffect(() => {
    run(load)();
    const refresh = () => load().catch(() => {});
    socket?.on("notification", refresh);
    return () => socket?.off("notification", refresh);
  }, [socket]);
  return (
    <>
      <button className="soft" onClick={run(async () => {
        await api("/notifications/read", "POST");
        await load();
      })}>
        Mark all read
      </button>
      {notes.map((n) => (
        <div className={n.read ? "card" : "card unread"} key={n._id}>
          <b>{n.actor?.username}</b> — {n.kind}
        </div>
      ))}
    </>
  );
}
