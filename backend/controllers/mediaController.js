import { uploadMedia } from "../config/imagekit.js";

export async function uploadMediaController(req, res) {
  if (!process.env.IMAGEKIT_PRIVATE_KEY) {
    return res.status(503).json({ error: "Configure ImageKit first" });
  }
  if (!req.file) {
    return res.status(400).json({ error: "Image or video required" });
  }

  const result = await uploadMedia(req.file);
  res.json(result);
}
