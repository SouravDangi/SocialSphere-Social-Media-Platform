import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createPost, createListPosts, deletePost, createToggleLike, listComments, createComment,
} from "../controllers/postController.js";

export function createPostRoutes({ redis, notify }) {
  const router = Router();
  router.post("/posts", asyncHandler(createPost));
  router.get("/posts", asyncHandler(createListPosts(redis)));
  router.delete("/posts/:id", asyncHandler(deletePost));
  router.post("/posts/:id/like", asyncHandler(createToggleLike(notify)));
  router.get("/posts/:id/comments", asyncHandler(listComments));
  router.post("/posts/:id/comments", asyncHandler(createComment(notify)));
  return router;
}
