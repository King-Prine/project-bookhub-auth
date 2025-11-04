// src/middleware/jwt.ts
import type { Request, Response, NextFunction } from "express";
import jwt, { type Secret } from "jsonwebtoken";

const JWT_SECRET: Secret = (process.env.JWT_SECRET ?? "please_change_this_jwt_secret") as Secret;

export default function jwtMiddleware(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: "missing auth header" });

  const parts = auth.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") return res.status(401).json({ error: "bad auth format" });
  const token = parts[1]!;

  try {
    const payload = jwt.verify(token, JWT_SECRET) as unknown as { userId: number; email: string };
    if (!payload?.userId || !payload?.email) return res.status(401).json({ error: "invalid token" });
 
    (req as any).user = { id: payload.userId, email: payload.email };
    next();
  } catch (err) {
    return res.status(401).json({ error: "invalid token" });
  }
}
