import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getMe, updateMe, listUsers, createFollowUser } from "../controllers/userController.js";

export function createUserRoutes(notify) {
  const router = Router();
  router.get("/me", asyncHandler(getMe));
  router.patch("/me", asyncHandler(updateMe));
  router.get("/users", asyncHandler(listUsers));
  router.post("/users/:id/follow", asyncHandler(createFollowUser(notify)));
  return router;
}
