import React, { useEffect, useState } from "react";
import PostForm from "../components/PostForm";
import PostCard from "../components/PostCard";
import Avatar from "../components/Avatar";

const EMPTY = {
  post: ["No posts yet", "When people share something, it will show up here. Publish the first one above."],
  reel: ["No reels yet", "Short videos from your people will appear here."],
  story: ["No stories right now", "Stories from the last day will show up here."],
};

export default function Feed({ kind, following, setFollowing, api, run, me, users }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  async function load(append = false) {
    const q = new URLSearchParams({ kind, following: String(following) });
    if (append && posts.length) q.set("before", posts.at(-1)._id);
    const data = await api("/posts?" + q);
    setPosts((old) => (append ? [...old, ...data] : data));
    setHasMore(data.length > 0);
  }

  useEffect(() => {
    setLoading(true);
    run(async () => {
      try {
        await load();
      } finally {
        setLoading(false);
      }
    })();
    // Reload when tab or filter changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, following]);

  const loadMore = run(async () => {
    setLoadingMore(true);
    try {
      await load(true);
    } finally {
      setLoadingMore(false);
    }
  });

  const [emptyTitle, emptyText] = EMPTY[kind] || EMPTY.post;

  return (
    <div className="feed">
      {kind === "story" && users?.length > 0 && (
        <div className="story-row" aria-label="People">
          {users.slice(0, 12).map((u) => (
            <div className="story-item" key={u._id}>
              <Avatar name={u.username} size={56} ring />
              <span>{u.username}</span>
            </div>
          ))}
        </div>
      )}

      <PostForm kind={kind} api={api} run={run} me={me} onPublished={() => load()} />

      <div className="feed-bar">
        <div className="segmented" role="group" aria-label="Feed filter">
          <button className={!following ? "seg active" : "seg"} onClick={() => setFollowing(false)}>Everyone</button>
          <button className={following ? "seg active" : "seg"} onClick={() => setFollowing(true)}>Following</button>
        </div>
      </div>

      {loading ? (
        <div aria-label="Loading">
          {[0, 1].map((i) => (
            <div className="card skeleton-card" key={i}>
              <div className="skeleton-row"><span className="skeleton circle" /><span className="skeleton line short" /></div>
              <span className="skeleton line" />
              <span className="skeleton line" />
              <span className="skeleton block" />
            </div>
          ))}
        </div>
      ) : posts.length === 0 ? (
        <div className="card empty-state">
          <h2>{emptyTitle}</h2>
          <p>{following ? "Nothing from people you follow yet. Try the Everyone tab." : emptyText}</p>
        </div>
      ) : (
        posts.map((p) => (
          <PostCard
            key={p._id}
            post={p}
            me={me}
            api={api}
            run={run}
            onDelete={() => setPosts((old) => old.filter((x) => x._id !== p._id))}
          />
        ))
      )}

      {!loading && posts.length > 0 && hasMore && (
        <button className="btn-soft load-more" onClick={loadMore} disabled={loadingMore}>
          {loadingMore ? "Loading…" : "Load more"}
        </button>
      )}
    </div>
  );
}
