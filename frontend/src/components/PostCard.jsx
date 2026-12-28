import React, { useEffect, useState } from "react";
import Avatar from "./Avatar";
import { HeartIcon, CommentIcon, TrashIcon, SendIcon } from "./icons";
import { timeAgo } from "../utils";

export default function PostCard({ post, me, api, run, onDelete }) {
  const [likes, setLikes] = useState(post.likes || []);
  const [comments, setComments] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => setLikes(post.likes || []), [post.likes]);

  const url = "/posts/" + post._id;
  const liked = likes.includes(me?._id);
  const isVideo = post.kind === "reel" || /\.(mp4|webm|mov)(\?|$)/i.test(post.media || "");
  const own = post.author?._id === me?._id;

  const like = run(async () => {
    const r = await api(url + "/like", "POST");
    setLikes((old) => (r.liked ? [...old, me._id] : old.filter((x) => x !== me._id)));
  });

  const toggleComments = run(async () => {
    setComments(comments ? null : await api(url + "/comments"));
  });

  const remove = run(async () => {
    try {
      await api(url, "DELETE");
    } catch (err) {
      if (err.status !== 404) throw err;
    }
    onDelete();
  });

  const comment = run(async (e) => {
    e.preventDefault();
    const text = commentText.trim();
    if (!text) return;
    await api(url + "/comments", "POST", { text });
    setCommentText("");
    setComments(await api(url + "/comments"));
  });

  return (
    <article className={post.kind === "reel" ? "card post reel-card" : "card post"}>
      <header className="post-head">
        <Avatar name={post.author?.username} size={42} ring={post.kind === "story"} />
        <div className="post-meta">
          <b>{post.author?.username || "Unknown"}</b>
          <small>
            @{post.author?.username} · {timeAgo(post.createdAt)}
            {post.kind !== "post" && <span className="kind-tag">{post.kind}</span>}
          </small>
        </div>
        {own && !confirmDelete && (
          <button className="icon-btn subtle" onClick={() => setConfirmDelete(true)} aria-label="Delete post">
            <TrashIcon />
          </button>
        )}
      </header>

      {post.caption && <p className="post-caption">{post.caption}</p>}
      {post.media &&
        (isVideo ? (
          <video className="post-media" controls playsInline preload="metadata" src={post.media} />
        ) : (
          <img className="post-media" src={post.media} alt="Post media" loading="lazy" />
        ))}

      {confirmDelete && (
        <div className="confirm-bar">
          <span>Delete this {post.kind}?</span>
          <button className="btn-danger" onClick={remove}>Delete</button>
          <button className="btn-soft" onClick={() => setConfirmDelete(false)}>Cancel</button>
        </div>
      )}

      <div className="post-actions">
        <button className={liked ? "action-btn liked" : "action-btn"} onClick={like} aria-pressed={liked}>
          <HeartIcon filled={liked} /> <span>{likes.length}</span>
        </button>
        <button className="action-btn" onClick={toggleComments} aria-expanded={Boolean(comments)}>
          <CommentIcon /> <span>{comments ? "Hide comments" : "Comments"}</span>
        </button>
      </div>

      {comments && (
        <div className="comments">
          {comments.length === 0 && <p className="empty-line">No comments yet. Be the first.</p>}
          {comments.map((c) => (
            <div className="comment" key={c._id}>
              <Avatar name={c.author?.username} size={30} />
              <p><b>{c.author?.username}</b> {c.text}</p>
            </div>
          ))}
          <form className="comment-form" onSubmit={comment}>
            <Avatar name={me?.username} size={30} />
            <input
              name="text"
              required
              placeholder="Write a comment…"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              aria-label="Write a comment"
            />
            <button className="icon-btn send" aria-label="Send comment"><SendIcon /></button>
          </form>
        </div>
      )}
    </article>
  );
}
