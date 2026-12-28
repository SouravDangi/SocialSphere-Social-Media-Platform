import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { listNotifications, markNotificationsRead } from "../controllers/notificationController.js";

const router = Router();
router.get("/notifications", asyncHandler(listNotifications));
router.post("/notifications/read", asyncHandler(markNotificationsRead));
export default router;
