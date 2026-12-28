import React, { useState, useEffect } from "react";
import PostForm from "../components/PostForm";
import PostCard from "../components/PostCard";
export default function Feed({ kind, following, setFollowing, api, run, me }) {
  const [posts, setPosts] = useState([]);
  async function load(append = false) {
    const q = new URLSearchParams({ kind, following: String(following) });
    if (append && posts.length) q.set("before", posts.at(-1)._id);
    const data = await api("/posts?" + q);
    setPosts((old) => (append ? [...old, ...data] : data));
  }
  useEffect(() => {
    run(load)();
  }, [following]);
  return (
    <>
      <PostForm kind={kind} api={api} run={run} onPublished={() => load()} />
      <label className="toggle">
        <input type="checkbox" checked={following} onChange={(e) => setFollowing(e.target.checked)} />
        Following only
      </label>
      {posts.map((p) => (
        <PostCard key={p._id} post={p} me={me} api={api} run={run}
          onDelete={() => setPosts((old) => old.filter((x) => x._id !== p._id))} />
      ))}
      <button className="soft" onClick={run(() => load(true))}>Load more</button>
    </>
  );
}