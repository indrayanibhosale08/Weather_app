// server/middleware/auth.js
const jwt = require('jsonwebtoken');

/**
 * This is an Express middleware function. Its purpose is to verify an incoming
 * JSON Web Token (JWT) from the client to authenticate them.
 *
 * @param {object} req - The Express request object.
 * @param {object} res - The Express response object.
 * @param {function} next - The callback function to pass control to the next middleware.
 */
module.exports = function (req, res, next) {
  // 1. Get the token from the 'Authorization' header of the incoming request.
  // The standard format is "Authorization: Bearer <token>".
  const authHeader = req.header('Authorization');

  // 2. Check if the Authorization header or the token itself is missing.
  if (!authHeader) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  // 3. The token from the client will be in the format "Bearer <token>".
  // We need to split the string by the space and take the second part to get the actual token.
  const token = authHeader.split(' ')[1];
  
  if (!token) {
      return res.status(401).json({ msg: 'Token format is invalid (must be "Bearer <token>"), authorization denied' });
  }

  // 4. Verify the token's authenticity and check if it's expired.
  try {
    // jwt.verify() decodes the token. If the token is invalid or expired, it throws an error.
    // The first argument is the token, the second is the secret key used to sign it.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 5. If verification is successful, the 'decoded' object will contain the original
    // payload (e.g., { user: { id: '...' } }). We attach this user object to the
    // Express request object (req).
    req.user = decoded.user;

    // 6. Call next() to pass control to the next function in the middleware chain,
    // which will be the actual route handler (e.g., the handler for POST /api/locations).
    next();
  } catch (err) {
    // If jwt.verify() throws an error, it means the token is not valid.
    res.status(401).json({ msg: 'Token is not valid' });
  }
};