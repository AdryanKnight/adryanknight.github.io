const crypto = require('crypto');

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) return res.status(401).json({ message: 'Authorization token required.' });

  try {
    const token = match[1];
    const parts = token.split('.');
    if (parts.length !== 3) throw new Error('Malformed token');
    const [header, payload, signature] = parts;
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error('JWT_SECRET is not configured');
    const jwtHeader = JSON.parse(Buffer.from(header, 'base64url').toString('utf8'));
    if (jwtHeader.alg !== 'HS256' || jwtHeader.typ !== 'JWT') throw new Error('Unexpected token algorithm');
    const expected = crypto.createHmac('sha256', secret).update(`${header}.${payload}`).digest('base64url');
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) throw new Error('Bad signature');
    const claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!claims.exp || claims.exp <= Math.floor(Date.now() / 1000)) throw new Error('Expired token');
    req.auth = claims;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired authorization token.' });
  }
};
