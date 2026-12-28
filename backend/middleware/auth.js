import { verifyToken } from "../utils/jwt.js";

export function requireAuth(req, res, next) {
  try {
    req.uid = verifyToken(req.headers.authorization?.split(" ")[1]);
    next();
  } catch {
    res.status(401).json({ error: "Login required" });
  }
}
