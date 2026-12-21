import { Router } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { requireAuth, signToken } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { httpError } from "../utils/httpError.js";

const router = Router();

function validateCredentials({ name, email, password }, { requireName }) {
  const details = [];
  if (requireName && (!name || name.trim().length < 2)) {
    details.push("Name must be at least 2 characters.");
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    details.push("Enter a valid email.");
  }
  if (!password || password.length < 8) {
    details.push("Password must be at least 8 characters.");
  }
  return details;
}

router.post(
  "/register",
  asyncHandler(async (req, res) => {
    const { name, email, password } = req.body || {};
    const details = validateCredentials({ name, email, password }, { requireName: true });
    if (details.length) throw httpError(400, "Check the form and try again.", details);

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name: name.trim(), email, passwordHash });
    const token = signToken(user.id);

    res.status(201).json({ token, user: user.toSafeJSON() });
  })
);

router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { email, password } = req.body || {};
    const details = validateCredentials({ email, password }, { requireName: false });
    if (details.length) throw httpError(400, "Check the form and try again.", details);

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) throw httpError(401, "Email or password is incorrect.");

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw httpError(401, "Email or password is incorrect.");

    const token = signToken(user.id);
    res.json({ token, user: user.toSafeJSON() });
  })
);

router.get(
  "/me",
  requireAuth,
  asyncHandler(async (req, res) => {
    res.json({ user: req.user.toSafeJSON() });
  })
);

export default router;
