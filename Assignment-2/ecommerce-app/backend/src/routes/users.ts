import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { User } from "../models/User";

export const userRouter = Router();

const registerSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  password: z.string().min(8).max(72),
});

const loginSchema = z.object({
  email: z.string().trim().email().transform((value) => value.toLowerCase()),
  password: z.string().min(1).max(72),
});

function createToken(userId: string) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET || "development-only-secret", { expiresIn: "2h" });
}

function publicUser(user: any) {
  return { id: user._id.toString(), name: user.name, email: user.email };
}

userRouter.post("/register", async (req, res, next) => {
  try {
    const input = registerSchema.parse(req.body);
    const existing = await User.findOne({ email: input.email });
    if (existing) return res.status(409).json({ error: "Email is already registered" });
    const user = await User.create({ name: input.name, email: input.email, passwordHash: await bcrypt.hash(input.password, 12) });
    res.status(201).json({ data: { user: publicUser(user), token: createToken(user._id.toString()) } });
  } catch (error) { next(error); }
});

userRouter.post("/login", async (req, res, next) => {
  try {
    const input = loginSchema.parse(req.body);
    const user = await User.findOne({ email: input.email }).select("+passwordHash");
    if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    res.json({ data: { user: publicUser(user), token: createToken(user._id.toString()) } });
  } catch (error) { next(error); }
});
