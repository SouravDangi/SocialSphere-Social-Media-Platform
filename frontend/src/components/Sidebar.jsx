import React from "react";
const links = [["post", "Feed"], ["reel", "Reels"], ["story", "Stories"], ["people", "People"], ["chat", "Messages"], ["notifications", "Notifications"], ["profile", "Profile"]];
export default function Sidebar({ page, onSelect, onLogout }) {
  return (
    <aside>
      <div className="brand">SocialSphere</div>
      <nav>
        {links.map(([key, label]) => (
          <button key={key} className={page === key ? "active" : ""} onClick={() => onSelect(key)}>
            {label}
          </button>
        ))}
      </nav>
      <button className="logout" onClick={onLogout}>Log out</button>
    </aside>
  );
}
