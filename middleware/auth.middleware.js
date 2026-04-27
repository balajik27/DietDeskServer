// middleware/auth-middleware.js
const { verifyAccessToken } = require('../services/authService');

module.exports = function authMiddleware(req, res, next) {
  console.log("req.headers= " , req.headers)
  // ✅ Get the Authorization header
  const header = req.get('Authorization');

  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ error: 'Malformed Authorization header' });
  }

  try {
    const payload = verifyAccessToken(token); // { sub, tenantSlug, ... }
    req.user = { id: payload.sub, tenantSlug: payload.tenantSlug };

    // Optional cross-check (reject only if both present and disagree)
    const headerSlug = req.get('X-Tenant-Slug');
    if (headerSlug && headerSlug !== payload.tenantSlug) {
      return res.status(403).json({ error: 'Token tenant mismatch' });
    }

    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};