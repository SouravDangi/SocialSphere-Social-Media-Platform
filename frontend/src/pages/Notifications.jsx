import React, { useEffect, useState } from "react";
import Avatar from "../components/Avatar";
import { CheckIcon } from "../components/icons";
import { timeAgo } from "../utils";

const KIND_TEXT = {
  like: "liked your post",
  comment: "commented on your post",
  follow: "started following you",
  message: "sent you a message",
};

export default function Notifications({ socket, api, run }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => setNotes(await api("/notifications"));

  useEffect(() => {
    run(async () => {
      try {
        await load();
      } finally {
        setLoading(false);
      }
    })();
    const refresh = () => load().catch(() => {});
    socket?.on("notification", refresh);
    return () => socket?.off("notification", refresh);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [socket]);

  const unread = notes.filter((n) => !n.read).length;

  const markAll = run(async () => {
    await api("/notifications/read", "POST");
    await load();
  });

  return (
    <div className="notifications">
      <div className="feed-bar">
        <span className="muted">{unread ? unread + " unread" : "All caught up"}</span>
        {unread > 0 && (
          <button className="btn-soft icon-label" onClick={markAll}>
            <CheckIcon /> <span>Mark all read</span>
          </button>
        )}
      </div>
      {loading ? (
        <div className="card skeleton-card"><span className="skeleton line" /><span className="skeleton line short" /></div>
      ) : notes.length === 0 ? (
        <div className="card empty-state">
          <h2>No notifications yet</h2>
          <p>Likes, comments and new followers will show up here.</p>
        </div>
      ) : (
        notes.map((n) => (
          <div className={n.read ? "card note" : "card note unread"} key={n._id}>
            <Avatar name={n.actor?.username} size={42} />
            <p>
              <b>{n.actor?.username || "Someone"}</b> {KIND_TEXT[n.kind] || n.kind}
              {n.createdAt && <small>{timeAgo(n.createdAt)}</small>}
            </p>
            {!n.read && <span className="unread-dot" aria-label="Unread" />}
          </div>
        ))
      )}
    </div>
  );
}
