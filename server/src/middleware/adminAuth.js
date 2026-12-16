import { timingSafeEqual } from "node:crypto";
export default function adminAuth(req, res, next) {
  const expected = process.env.ADMIN_API_KEY;
  const supplied =
    (req.headers.authorization || "").match(/^Bearer\s+(.+)$/i)?.[1] || "";
  if (!expected)
    return res
      .status(503)
      .json({
        message:
          "Admin authentication is not configured. Set ADMIN_API_KEY on the server.",
      });
  const a = Buffer.from(expected),
    b = Buffer.from(supplied);
  if (a.length !== b.length || !timingSafeEqual(a, b))
    return res.status(401).json({ message: "Invalid admin API key." });
  return next();
}
