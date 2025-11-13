const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();

const isLoggedIn = (req, res, next) => {
  try {
    // Check for token in headers
    const token = req.headers.authorization?.split(' ')[1] || req.headers.token || req.cookies.token;
    if (!token) {

      return res.status(401).json({
        message: "Authentication required"
      });
    }

    // Verify token
    jwt.verify(token, process.env.JWT_SEC, (err, decoded) => {
      if (err) {
        return res.status(403).json({
          message: "Invalid token"
        });
      }

      // Add decoded user to request
      req.user = decoded;
      next();
    });
  } catch (error) {
    next(error);
  }
};

module.exports = isLoggedIn;