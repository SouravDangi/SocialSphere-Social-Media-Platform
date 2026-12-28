import React, { useCallback, useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";
import { base, createApi } from "./services/api";
import { Sidebar, MobileChrome } from "./components/Nav";
import { XIcon } from "./components/icons";
import Login from "./pages/Login";
import Feed from "./pages/Feed";
import People from "./pages/People";
import Chat from "./pages/Chat";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";

const TITLES = {
  post: "Your feed",
  reel: "Reels",
  story: "Stories",
  people: "People",
  chat: "Messages",
  notifications: "Notifications",
  profile: "Profile",
};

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
    (fn) =>
      async (...args) => {
        try {
          setError("");
          return await fn(...args);
        } catch (e) {
          setError(e.message || "Something went wrong");
        }
      },
    []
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const logout = () => {
    sessionStorage.removeItem("token");
    setToken("");
    setMe(null);
    setUsers([]);
    setPeer("");
    setPage("post");
    setError("");
  };

  if (!token) {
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
  }

  const shared = { api, run, me };

  return (
    <div className="layout">
      <Sidebar page={page} onSelect={setPage} onLogout={logout} me={me} />
      <MobileChrome page={page} onSelect={setPage} onLogout={logout} title={TITLES[page]} />
      <main className={page === "chat" ? "content content-wide" : "content"}>
        <h1 className="page-title">{TITLES[page]}</h1>
        {error && (
          <div className="error-banner" role="alert">
            <span>{error}</span>
            <button className="icon-btn" onClick={() => setError("")} aria-label="Dismiss error">
              <XIcon />
            </button>
          </div>
        )}
        {["post", "reel", "story"].includes(page) && (
          <Feed
            key={page}
            {...shared}
            kind={page}
            following={following}
            setFollowing={setFollowing}
            users={users}
          />
        )}
        {page === "people" && (
          <People
            {...shared}
            users={users}
            setMe={setMe}
            onMessage={(id) => {
              setPeer(id);
              setPage("chat");
            }}
          />
        )}
        {page === "chat" && <Chat {...shared} users={users} peer={peer} setPeer={setPeer} socket={socket} />}
        {page === "notifications" && <Notifications {...shared} socket={socket} />}
        {page === "profile" && me && <Profile {...shared} setMe={setMe} users={users} />}
      </main>
    </div>
  );
}
