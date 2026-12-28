import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { createToken } from "../utils/jwt.js";

export async function register(req, res) {
  const { username, email, password } = req.body;
  if (
    typeof password !== "string" ||
    password.length < 8 ||
    password.length > 72 ||
    !username ||
    !email
  ) {
    return res.status(400).json({
      error: "Username, email and password (8–72 characters) required",
    });
  }

  const user = await User.create({
    username,
    email,
    passwordHash: await bcrypt.hash(password, 12),
  });
  res.status(201).json({ token: createToken(user), id: user._id });
}

export async function login(req, res) {
  const user = await User.findOne({
    email: String(req.body.email).toLowerCase(),
  }).select("+passwordHash");

  if (
    !user ||
    typeof req.body.password !== "string" ||
    !(await bcrypt.compare(req.body.password, user.passwordHash))
  ) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  res.json({ token: createToken(user), id: user._id });
}
