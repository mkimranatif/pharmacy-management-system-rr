import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production"

export function jwtSign(payload: { userId: number; email: string }) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" })
}

export function jwtVerify(token: string) {
  return jwt.verify(token, JWT_SECRET) as { userId: number; email: string; iat: number; exp: number }
}
