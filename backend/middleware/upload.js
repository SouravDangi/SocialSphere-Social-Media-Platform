import multer from "multer";

export const mediaUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 30 * 1024 * 1024 },
  fileFilter: (req, file, callback) =>
    callback(null, /^(image|video)\//.test(file.mimetype)),
});
