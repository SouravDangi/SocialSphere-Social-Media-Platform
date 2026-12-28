import React, { useState, useEffect } from "react";
import Avatar from "./Avatar";
export default function PostCard({ post, me, api, run, onDelete }) {
  const [comments, setComments] = useState(null);
  const [likes, setLikes] = useState(post.likes);
  useEffect(() => setLikes(post.likes), [post.likes]);
  const url = "/posts/" + post._id;
  const liked = likes.includes(me?._id);
  const isVideo = post.kind === "reel" || /\.(mp4|webm|mov)(\?|$)/i.test(post.media);

  const like = run(async () => {
    const r = await api(url + "/like", "POST");
    setLikes((old) => (r.liked ? [...old, me._id] : old.filter((x) => x !== me._id)));
  });
  const toggle = run(async () => setComments(comments ? null : await api(url + "/comments")));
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
    const f = e.target;
    await api(url + "/comments", "POST", { text: new FormData(f).get("text") });
    f.reset();
    setComments(await api(url + "/comments"));
  });

  return (
    <article className="card">
      <header>
        <Avatar name={post.author?.username} />
        <div>
          <b>@{post.author?.username}</b>
          <small>{new Date(post.createdAt).toLocaleString()}</small>
        </div>
      </header>
      <p>{post.caption}</p>
      {post.media && (isVideo ? <video controls src={post.media} /> : <img src={post.media} alt="Post media" />)}
      <div className="actions">
        <button className={liked ? "soft liked" : "soft"} onClick={like}>
          {liked ? "♥" : "♡"} {likes.length}
        </button>
        <button className="soft" onClick={toggle}>Comments</button>
        {post.author?._id === me?._id && <button className="soft danger" onClick={remove}>Delete</button>}
      </div>
      {comments && (
        <>
          <form className="inline" onSubmit={comment}>
            <input name="text" required placeholder="Write a comment" />
            <button>Send</button>
          </form>
          {comments.map((c) => (
            <p key={c._id}><b>{c.author?.username}: </b>{c.text}</p>
          ))}
        </>
      )}
    </article>
  );
}