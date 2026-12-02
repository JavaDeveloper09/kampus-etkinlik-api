import jwt from "jsonwebtoken";

function unauthorized(res, message) {
  return res.status(401).json({ error: { message } });
}

// Korumalı rotalardan önce çalışır: "Bu isteği gönderen kim?"
export function requireAuth(req, res, next) {
  const header = req.headers.authorization ?? "";

  if (!header.startsWith("Bearer ")) {
    return unauthorized(res, "Missing or invalid Authorization header");
  }

  const token = header.slice(7).trim();

  try {
    // verify: bozuk, sahte (başka secret) ve süresi dolmuş token'da hata fırlatır
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (!payload.sub) return unauthorized(res, "Invalid token");
    req.user = { id: payload.sub };
    next();
  } catch {
    return unauthorized(res, "Invalid or expired token");
  }
}