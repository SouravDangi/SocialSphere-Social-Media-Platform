import React, { useRef, useState } from "react";
import Avatar from "./Avatar";
import { ImageIcon, LinkIcon } from "./icons";

const PLACEHOLDERS = {
  post: "Share something with your people…",
  reel: "Caption your reel…",
  story: "Add a caption to your story…",
};

export default function PostForm({ kind, api, run, onPublished, me }) {
  const [caption, setCaption] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [showUrl, setShowUrl] = useState(false);
  const [fileName, setFileName] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);

  const submit = run(async (e) => {
    e.preventDefault();
    const form = e.target;
    const f = new FormData(form);
    let media = f.get("media") || "";
    let mediaFileId = "";
    const file = f.get("file");
    setBusy(true);
    try {
      if (file && file.size) {
        const data = new FormData();
        data.append("file", file);
        const uploaded = await api("/media", "POST", data);
        media = uploaded.url;
        mediaFileId = uploaded.fileId;
      }
      await api("/posts", "POST", { caption: f.get("caption"), media, mediaFileId, kind });
      form.reset();
      setCaption("");
      setMediaUrl("");
      setFileName("");
      setShowUrl(false);
      await onPublished();
    } finally {
      setBusy(false);
    }
  });

  const canPublish = !busy && (caption.trim() || mediaUrl.trim() || fileName);

  return (
    <form className="card composer" onSubmit={submit}>
      <div className="composer-row">
        <Avatar name={me?.username} size={40} />
        <textarea
          name="caption"
          rows={2}
          maxLength={500}
          placeholder={PLACEHOLDERS[kind] || PLACEHOLDERS.post}
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          aria-label="Caption"
        />
      </div>
      {showUrl && (
        <input
          name="media"
          type="url"
          placeholder="HTTPS image or video URL (optional)"
          value={mediaUrl}
          onChange={(e) => setMediaUrl(e.target.value)}
          aria-label="Media URL"
        />
      )}
      {!showUrl && <input type="hidden" name="media" value="" />}
      <input
        ref={fileRef}
        type="file"
        name="file"
        accept="image/*,video/*"
        className="visually-hidden"
        onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
        aria-label="Upload photo or video"
      />
      <div className="composer-bar">
        <div className="composer-tools">
          <button type="button" className="tool-btn" onClick={() => fileRef.current?.click()}>
            <ImageIcon /> <span>{fileName || "Photo / video"}</span>
          </button>
          <button type="button" className={showUrl ? "tool-btn on" : "tool-btn"} onClick={() => setShowUrl((v) => !v)}>
            <LinkIcon /> <span>Link</span>
          </button>
        </div>
        <span className="char-count">{caption.length}/500</span>
        <button className="btn-primary" disabled={!canPublish}>
          {busy ? "Publishing…" : "Publish"}
        </button>
      </div>
    </form>
  );
}
