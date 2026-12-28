import { User } from "../models/User.js";
import { Post } from "../models/Post.js";
import { Comment } from "../models/Comment.js";

export async function createPost(req, res) {
  const { caption = "", media = "", mediaFileId = "", kind = "post" } = req.body;
  if (!caption && !media) return res.status(400).json({ error: "Empty post" });
  if (kind !== "post" && !media) {
    return res.status(400).json({ error: "Media required" });
  }
  if (media && !/^https:\/\//.test(media)) {
    return res.status(400).json({ error: "HTTPS media URL required" });
  }

  const post = await Post.create({
    author: req.uid,
    caption,
    media,
    mediaFileId,
    kind,
    expiresAt: kind === "story" ? new Date(Date.now() + 86400000) : undefined,
  });
  res.status(201).json(post);
}

export function createListPosts(redis) {
  return async function listPosts(req, res) {
    const kind = ["post", "reel", "story"].includes(req.query.kind)
      ? req.query.kind
      : "post";
    const query = { kind };
    if (kind === "story") query.expiresAt = { $gt: new Date() };
    if (req.query.before) query._id = { $lt: req.query.before };
    if (req.query.following === "true") {
      const user = await User.findById(req.uid);
      query.author = { $in: [req.uid, ...user.following] };
    }

    const key = "feed:" + JSON.stringify(query);
    if (redis && kind !== "story") {
      const cached = await redis.get(key);
      if (cached) return res.json(JSON.parse(cached));
    }

    const posts = await Post.find(query)
      .populate("author", "username")
      .sort({ _id: -1 })
      .limit(20);

    if (redis && kind !== "story") {
      await redis.setEx(key, 10, JSON.stringify(posts));
    }
    res.json(posts);
  };
}

export async function deletePost(req, res) {
  const post = await Post.findOneAndDelete({ _id: req.params.id, author: req.uid });
  if (!post) return res.sendStatus(404);
  await Comment.deleteMany({ post: post._id });
  res.sendStatus(204);
}

export function createToggleLike(notify) {
  return async function toggleLike(req, res) {
    const post = await Post.findById(req.params.id).orFail();
    const liked = post.likes.some((id) => String(id) === req.uid);
    await Post.updateOne(
      { _id: post._id },
      liked ? { $pull: { likes: req.uid } } : { $addToSet: { likes: req.uid } },
    );
    if (!liked) await notify(post.author, req.uid, "like");
    res.json({ liked: !liked });
  };
}

export async function listComments(req, res) {
  const comments = await Comment.find({ post: req.params.id })
    .populate("author", "username")
    .sort({ createdAt: -1 })
    .limit(100);
  res.json(comments);
}

export function createComment(notify) {
  return async function addComment(req, res) {
    const post = await Post.findById(req.params.id).orFail();
    const comment = await Comment.create({
      post: post._id,
      author: req.uid,
      text: req.body.text,
    });
    await notify(post.author, req.uid, "comment");
    res.status(201).json(comment);
  };
}
