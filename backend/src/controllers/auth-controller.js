import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user-model.js";

function sendError(res, status, message) {
  return res.status(status).json({ error: { message } });
}

function normalizeEmail(email) {
  return String(email).toLowerCase().trim();
}

// POST /auth/register
export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {};

    if (!name || !email || !password) {
      return sendError(res, 400, "name, email and password are required");
    }
    if (String(password).length < 6) {
      return sendError(res, 400, "Password must be at least 6 characters");
    }

    const existing = await User.findOne({ email: normalizeEmail(email) });
    if (existing) {
      return sendError(res, 409, "Email already registered");
    }

    const passwordHash = await bcrypt.hash(String(password), 10);
    const user = await User.create({ name, email, passwordHash });
    res.status(201).json(user);
  } catch (err) {
    if (err.code === 11000) return sendError(res, 409, "Email already registered");
    if (err.name === "ValidationError") return sendError(res, 400, err.message);
    next(err);
  }
}

// POST /auth/login
export async function login(req, res, next) {
  try {
    const { email, password } = req.body ?? {};

    if (!email || !password) {
      return sendError(res, 400, "email and password are required");
    }

    const user = await User.findOne({ email: normalizeEmail(email) });
    const ok = user && (await bcrypt.compare(String(password), user.passwordHash));
    if (!ok) {
      // kullanıcı yok ya da parola yanlış: ikisinde de aynı mesaj
      return sendError(res, 401, "Invalid email or password");
    }

    const token = jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "1h",
    });

    res.json({ token, user });
  } catch (err) {
    next(err);
  }
}

// GET /auth/me (önce requireAuth çalışır)
export async function me(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.user.id)) {
      return sendError(res, 401, "Invalid token");
    }
    const user = await User.findById(req.user.id);
    if (!user) return sendError(res, 401, "User not found");
    res.json(user);
  } catch (err) {
    next(err);
  }
}