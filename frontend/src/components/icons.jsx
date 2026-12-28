import React from "react";

// Small hand-written stroke icons (24x24, currentColor).
const base = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const HomeIcon = () => (
  <svg {...base}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M9.5 21v-6h5v6" /></svg>
);
export const ReelIcon = () => (
  <svg {...base}><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M8 4l3 5M14 4l3 5" /><path d="m10.5 12.5 4 2.5-4 2.5z" fill="currentColor" stroke="none" /></svg>
);
export const StoryIcon = () => (
  <svg {...base}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /></svg>
);
export const PeopleIcon = () => (
  <svg {...base}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5" /><path d="M16 5.2a3.5 3.5 0 0 1 0 5.9M17.8 15.4c2 .7 3.3 2.2 3.7 4.6" /></svg>
);
export const ChatIcon = () => (
  <svg {...base}><path d="M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z" transform="translate(0.5 0)" /><path d="M8.5 11h.01M12 11h.01M15.5 11h.01" strokeWidth="2.6" /></svg>
);
export const BellIcon = () => (
  <svg {...base}><path d="M18 16H6c1.2-1.6 2-3.2 2-6a4 4 0 0 1 8 0c0 2.8.8 4.4 2 6z" /><path d="M10 19a2.2 2.2 0 0 0 4 0" /></svg>
);
export const UserIcon = () => (
  <svg {...base}><circle cx="12" cy="8" r="4" /><path d="M4.5 21c.9-3.8 3.9-6 7.5-6s6.6 2.2 7.5 6" /></svg>
);
export const HeartIcon = ({ filled }) => (
  <svg {...base} fill={filled ? "currentColor" : "none"}>
    <path d="M12 20.5C6 16.5 3 13.3 3 9.6 3 6.9 5 5 7.6 5c1.7 0 3.4 1 4.4 2.5C13 6 14.7 5 16.4 5 19 5 21 6.9 21 9.6c0 3.7-3 6.9-9 10.9z" />
  </svg>
);
export const CommentIcon = () => (
  <svg {...base}><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.5 8.5 0 1 1 21 11.5z" /></svg>
);
export const SendIcon = () => (
  <svg {...base}><path d="M21 3 10.5 13.5" /><path d="M21 3 14 21l-3.5-7.5L3 10z" /></svg>
);
export const ImageIcon = () => (
  <svg {...base}><rect x="3" y="5" width="18" height="14" rx="2.5" /><circle cx="9" cy="10" r="1.8" /><path d="m4 18 5-5 3 3 4-4 4 4" /></svg>
);
export const LinkIcon = () => (
  <svg {...base}><path d="M10 14a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7.1-7.1L11 5.9" /><path d="M14 10a5 5 0 0 0-7.1 0L4.5 12.4a5 5 0 0 0 7.1 7.1L13 18.1" /></svg>
);
export const TrashIcon = () => (
  <svg {...base}><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /><path d="M10 11v6M14 11v6" /></svg>
);
export const LogoutIcon = () => (
  <svg {...base}><path d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3" /><path d="m16 17 5-5-5-5M21 12H9" /></svg>
);
export const BackIcon = () => (
  <svg {...base}><path d="m14.5 5.5-6.5 6.5 6.5 6.5" /></svg>
);
export const CheckIcon = () => (
  <svg {...base}><path d="m4.5 12.5 5 5 10-11" /></svg>
);
export const XIcon = () => (
  <svg {...base} width="18" height="18"><path d="m6 6 12 12M18 6 6 18" /></svg>
);
export const LogoMark = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" rx="14" fill="#0e7c5b" />
    <circle cx="32" cy="32" r="15" fill="none" stroke="#fff" strokeWidth="5" />
    <circle cx="32" cy="32" r="4" fill="#fff" />
  </svg>
);
