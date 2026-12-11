import { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { Error as MongooseError } from "mongoose";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    return res.status(400).json({ error: "Validation failed", details: err.errors.map((item) => ({ field: item.path.join("."), message: item.message })) });
  }
  if (err instanceof MongooseError.CastError) {
    return res.status(400).json({ error: "Invalid resource ID" });
  }
  if (err && typeof err === "object" && "code" in err && err.code === 11000) {
    return res.status(409).json({ error: "A record with that value already exists" });
  }
  const status = typeof err.status === "number" ? err.status : 500;
  const message = status >= 500 ? "Internal server error" : err.message;
  return res.status(status).json({ error: message });
};
