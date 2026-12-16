import { Router } from "express";
import Contact from "../models/Contact.js";
const router = Router();
const requests = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_SUBMISSIONS = 5;
router.post("/", async (req, res) => {
  const { name, email, message } = req.body || {};
  if (
    [name, email, message].some(
      (value) => typeof value !== "string" || !value.trim(),
    )
  )
    return res.status(400).json({ message: "Please complete every field." });
  if (name.length > 100 || email.length > 254 || message.length > 5000)
    return res
      .status(400)
      .json({ message: "One or more fields exceed the allowed length." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    return res
      .status(400)
      .json({ message: "Please enter a valid email address." });
  const now = Date.now();
  const key = req.ip || req.socket.remoteAddress || "unknown";
  for (const [ip, entry] of requests) {
    if (now - entry.startedAt > WINDOW_MS) requests.delete(ip);
  }
  const previous = requests.get(key);
  const record =
    !previous || now - previous.startedAt > WINDOW_MS
      ? { startedAt: now, count: 0 }
      : previous;
  if (record.count >= MAX_SUBMISSIONS)
    return res
      .status(429)
      .json({ message: "Too many messages. Please try again later." });
  record.count += 1;
  requests.set(key, record);
  try {
    await Contact.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
    });
    return res
      .status(201)
      .json({ message: "Thanks! Your message has been received." });
  } catch (error) {
    console.error("Contact submission failed:", error.message);
    return res
      .status(500)
      .json({ message: "Message could not be sent. Please try again." });
  }
});
export default router;
