import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { getMessages } from "../controllers/messageController.js";

const router = Router();
router.get("/messages/:id", asyncHandler(getMessages));
export default router;
