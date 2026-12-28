import React, { useState, useEffect } from "react";
export default function Chat({ users, peer, setPeer, socket, me, api, run }) {
  const [messages, setMessages] = useState([]);
  useEffect(() => {
    setMessages([]);
    if (!peer) return;
    let active = true;
    run(async () => {
      const data = await api("/messages/" + peer);
      if (active) setMessages(data);
    })();
    const add = (m) => {
      if ([m.sender, m.recipient].includes(peer)) setMessages((old) => [...old, m]);
    };
    socket?.on("message", add);
    return () => {
      active = false;
      socket?.off("message", add);
    };
  }, [peer, socket]);

  const send = run(async (e) => {
    e.preventDefault();
    const f = e.target;
    const text = new FormData(f).get("text");
    if (!peer || !socket?.connected) throw Error("Select a user and connect first");
    await new Promise((resolve, reject) =>
      socket.timeout(5000).emit("message", { recipient: peer, text }, (err, r) =>
        err || r?.error ? reject(Error("Send failed")) : resolve(),
      ),
    );
    f.reset();
  });

  return (
    <>
      <select value={peer} onChange={(e) => setPeer(e.target.value)}>
        <option value="">Choose a person</option>
        {users.map((u) => <option key={u._id} value={u._id}>{u.username}</option>)}
      </select>
      <div className="card chat">
        {messages.map((m) => (
          <p key={m._id} className={m.sender === me?._id ? "mine" : "theirs"}>{m.text}</p>
        ))}
      </div>
      <form className="inline" onSubmit={send}>
        <input name="text" required placeholder="Message" />
        <button>Send</button>
      </form>
    </>
  );
}
