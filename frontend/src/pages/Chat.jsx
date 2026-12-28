import React, { useEffect, useRef, useState } from "react";
import Avatar from "../components/Avatar";
import { BackIcon, SendIcon } from "../components/icons";
import { clockTime } from "../utils";

export default function Chat({ users, peer, setPeer, socket, me, api, run }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    setMessages([]);
    if (!peer) return;
    let active = true;
    setLoading(true);
    run(async () => {
      try {
        const data = await api("/messages/" + peer);
        if (active) setMessages(data);
      } finally {
        if (active) setLoading(false);
      }
    })();
    const add = (m) => {
      if ([m.sender, m.recipient].includes(peer)) {
        setMessages((old) => (old.some((x) => x._id === m._id) ? old : [...old, m]));
      }
    };
    socket?.on("message", add);
    return () => {
      active = false;
      socket?.off("message", add);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [peer, socket]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, peer]);

  const send = run(async (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    if (!peer || !socket?.connected) throw Error("Select a person and wait for the connection first");
    await new Promise((resolve, reject) =>
      socket.timeout(5000).emit("message", { recipient: peer, text: value }, (err, r) =>
        err || r?.error ? reject(Error("Send failed")) : resolve()
      )
    );
    setText("");
  });

  const peerUser = users.find((u) => u._id === peer);

  return (
    <div className={peer ? "chat-layout has-peer" : "chat-layout"}>
      <div className="card chat-list">
        <h2 className="panel-title">Conversations</h2>
        {users.length === 0 && <p className="empty-line">No people to message yet.</p>}
        {users.map((u) => (
          <button
            key={u._id}
            className={peer === u._id ? "chat-person active" : "chat-person"}
            onClick={() => setPeer(u._id)}
          >
            <Avatar name={u.username} size={40} />
            <span className="chat-person-text">
              <b>{u.username}</b>
              <small>{u.bio || "Tap to chat"}</small>
            </span>
          </button>
        ))}
      </div>

      <div className="card chat-panel">
        {peer ? (
          <>
            <header className="chat-head">
              <button className="icon-btn back-btn" onClick={() => setPeer("")} aria-label="Back to conversations">
                <BackIcon />
              </button>
              <Avatar name={peerUser?.username} size={38} />
              <div>
                <b>{peerUser?.username || "Chat"}</b>
                <small>{socket?.connected ? "Connected" : "Connecting…"}</small>
              </div>
            </header>
            <div className="chat-scroll" ref={scrollRef}>
              {loading && <p className="empty-line">Loading messages…</p>}
              {!loading && messages.length === 0 && (
                <p className="empty-line">No messages yet. Say hello.</p>
              )}
              {messages.map((m) => (
                <div key={m._id} className={m.sender === me?._id ? "bubble-row mine" : "bubble-row theirs"}>
                  <div className="bubble">
                    <p>{m.text}</p>
                    {m.createdAt && <small>{clockTime(m.createdAt)}</small>}
                  </div>
                </div>
              ))}
            </div>
            <form className="chat-form" onSubmit={send}>
              <input
                name="text"
                required
                placeholder="Message…"
                value={text}
                onChange={(e) => setText(e.target.value)}
                aria-label="Message"
                autoComplete="off"
              />
              <button className="btn-primary send-btn" aria-label="Send message">
                <SendIcon /> <span>Send</span>
              </button>
            </form>
          </>
        ) : (
          <div className="empty-state chat-empty">
            <h2>Pick a conversation</h2>
            <p>Choose someone from the list to start messaging.</p>
          </div>
        )}
      </div>
    </div>
  );
}
