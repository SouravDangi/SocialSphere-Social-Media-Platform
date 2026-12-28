import React from "react";
export default function PostForm({ kind, api, run, onPublished }) {
  const submit = run(async (e) => {
    e.preventDefault();
    const form = e.target;
    const f = new FormData(form);
    let media = f.get("media");
    let mediaFileId = "";
    const file = f.get("file");
    if (file.size) {
      const data = new FormData();
      data.append("file", file);
      const uploaded = await api("/media", "POST", data);
      media = uploaded.url;
      mediaFileId = uploaded.fileId;
    }
    await api("/posts", "POST", { caption: f.get("caption"), media, mediaFileId, kind });
    form.reset();
    await onPublished();
  });
  return (
    <form className="card" onSubmit={submit}>
      <textarea name="caption" placeholder="Share something…" />
      <input name="media" placeholder="HTTPS image or video URL (optional)" />
      <input type="file" name="file" accept="image/*,video/*" />
      <button>Publish</button>
    </form>
  );
}
