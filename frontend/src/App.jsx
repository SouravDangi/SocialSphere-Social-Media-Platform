import React, { useState, useEffect, useMemo, useCallback } from "react";
import { io } from "socket.io-client";
import { base, createApi } from "./services/api";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Feed from "./pages/Feed";
import People from "./pages/People";
import Chat from "./pages/Chat";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";

const titles = { post: "Your feed", reel: "Reels", story: "Stories", people: "People", chat: "Messages", notifications: "Notifications", profile: "Profile" };

export default function App() {
  const [token, setToken] = useState(sessionStorage.getItem("token") || "");
  const [me, setMe] = useState(null);
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState("post");
  const [peer, setPeer] = useState("");
  const [following, setFollowing] = useState(false);
  const [socket, setSocket] = useState(null);
  const [error, setError] = useState("");
  const api = useMemo(() => createApi(token), [token]);
  const run = useCallback(
    (fn) => async (...args) => {
      try {
        setError("");
        await fn(...args);
      } catch (e) {
        setError(e.message);
      }
    },
    [],
  );

  useEffect(() => {
    if (!token) return;
    run(async () => {
      setMe(await api("/me"));
      setUsers(await api("/users"));
    })();
    const s = io(base, { auth: { token } });
    setSocket(s);
    return () => s.disconnect();
  }, [token]);

  if (!token)
    return (
      <Login
        api={api}
        run={run}
        error={error}
        onToken={(t) => {
          sessionStorage.setItem("token", t);
          setToken(t);
        }}
      />
    );

  const logout = () => {
    sessionStorage.removeItem("token");
    setToken("");
    setMe(null);
    setUsers([]);
    setPeer("");
    setError("");
  };
  const shared = { api, run, me };

  return (
    <div className="layout">
      <Sidebar page={page} onSelect={setPage} onLogout={logout} />
      <main>
        <h1>{titles[page]}</h1>
        {error && <p className="error">{error}</p>}
        {["post", "reel", "story"].includes(page) && (
          <Feed key={page} kind={page} following={following} setFollowing={setFollowing} {...shared} />
        )}
        {page === "people" && (
          <People {...shared} users={users} setMe={setMe} onMessage={(id) => { setPeer(id); setPage("chat"); }} />
        )}
        {page === "chat" && <Chat {...shared} users={users} peer={peer} setPeer={setPeer} socket={socket} />}
        {page === "notifications" && <Notifications {...shared} socket={socket} />}
        {page === "profile" && me && <Profile {...shared} setMe={setMe} />}
      </main>
    </div>
  );
}
