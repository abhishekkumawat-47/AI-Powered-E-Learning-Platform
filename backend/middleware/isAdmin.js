const jwt = require("jsonwebtoken");
const { userModel } = require('../models/userModel');
const dotenv = require("dotenv");
dotenv.config();

const isAdmin = async (req, res, next) => {
  try {
    if (!req.headers.token) {
      return res.status(401).json({
        message: "No token provided",
        details: "Authorization token is required to proceed."
      });
    }

    jwt.verify(req.headers.token, process.env.JWT_SEC, async function (err, decoded) {
      if (err) {
        return res.status(401).json({
          message: "Invalid token",
          details: "The provided token is invalid or expired."
        });
      }
      
      // Assuming decoded has an id property
      const user = await userModel.findById(decoded.userid);
      
      if (!user) {
        return res.status(404).json({
          message: "User not found",
          details: "The requested user does not exist in our records."
        });
      }

      // Now we can safely compare the roles
      if (user.role !== "admin" && user.mainrole !== "superadmin") {
        return res.status(403).json({
          message: "You are not admin",
        });
      }

      req.user = user;
      next();
    });
  } catch (error) {
    console.error('Error checking admin status:', error);
    res.status(500).json({
      message: "An internal server error occurred",
      error: error.message
    });
  }
};

module.exports = isAdmin;
