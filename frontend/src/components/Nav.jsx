import React from "react";
import Avatar from "./Avatar";
import {
  HomeIcon, ReelIcon, StoryIcon, PeopleIcon, ChatIcon, BellIcon, UserIcon, LogoutIcon, LogoMark,
} from "./icons";

export const LINKS = [
  ["post", "Feed", HomeIcon],
  ["reel", "Reels", ReelIcon],
  ["story", "Stories", StoryIcon],
  ["people", "People", PeopleIcon],
  ["chat", "Messages", ChatIcon],
  ["notifications", "Notifications", BellIcon],
  ["profile", "Profile", UserIcon],
];

// Phone bottom bar: all main destinations, Stories included.
// Notifications live in the top bar.
const MOBILE_KEYS = ["post", "reel", "story", "people", "chat", "profile"];

export function Sidebar({ page, onSelect, onLogout, me }) {
  return (
    <aside className="sidebar">
      <div className="brand"><LogoMark /> <span>SocialSphere</span></div>
      <nav className="side-nav" aria-label="Primary">
        {LINKS.map(([key, label, Icon]) => (
          <button key={key} className={page === key ? "nav-item active" : "nav-item"} onClick={() => onSelect(key)}>
            <Icon /> <span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="side-foot">
        {me && (
          <button className="me-chip" onClick={() => onSelect("profile")}>
            <Avatar name={me.username} size={36} />
            <span className="me-chip-text"><b>{me.username}</b><small>{me.email}</small></span>
          </button>
        )}
        <button className="nav-item logout" onClick={onLogout}>
          <LogoutIcon /> <span>Log out</span>
        </button>
      </div>
    </aside>
  );
}

export function MobileChrome({ page, onSelect, onLogout, title }) {
  return (
    <>
      <header className="mobile-top">
        <div className="brand brand-small"><LogoMark size={28} /> <span>SocialSphere</span></div>
        <span className="mobile-title">{title}</span>
        <div className="mobile-top-actions">
          <button
            className={page === "notifications" ? "icon-btn active" : "icon-btn"}
            onClick={() => onSelect("notifications")}
            aria-label="Notifications"
          >
            <BellIcon />
          </button>
          <button className="icon-btn" onClick={onLogout} aria-label="Log out">
            <LogoutIcon />
          </button>
        </div>
      </header>
      <nav className="bottom-nav" aria-label="Primary">
        {LINKS.filter(([key]) => MOBILE_KEYS.includes(key)).map(([key, label, Icon]) => (
          <button key={key} className={page === key ? "bottom-item active" : "bottom-item"} onClick={() => onSelect(key)}>
            <Icon /> <span>{key === "chat" ? "Chats" : label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
