import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import { mediaUpload } from "../middleware/upload.js";
import { uploadMediaController } from "../controllers/mediaController.js";

const router = Router();
router.post("/media", mediaUpload.single("file"), asyncHandler(uploadMediaController));
export default router;
