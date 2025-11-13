const Lectures = require("../models/lectureModel");
const { userModel } = require("../models/userModel");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const fetchLectures = async (req, res) => {
  try {
    if (!req.headers.token) {
      return res.status(401).json({
        message: "No token provided",
        details: "Authorization token is required to proceed.",
      });
    }

    jwt.verify(
      req.headers.token,
      process.env.JWT_SEC,
      async function (err, decoded) {
        if (err) {
          return res.status(401).json({
            message: "Invalid token",
            details: "The provided token is invalid or expired.",
          });
        }

        const user = await userModel.findById(decoded.userid);
        if (!user) {
          return res.status(404).json({
            message: "User not found",
            details: "User associated with the token not found",
          });
        }

        const lectures = await Lectures.find({ course: req.params.id });
        if (!lectures?.length) {
          return res.status(404).json({
            message: "No lectures found",
            details: "No lectures available for this course",
          });
        }

        if (user.role === "admin" || user.role === "superadmin") {
          return res.json({ lectures });
        }

        // console.log("User subscription:", user.subscription);
        // console.log("Course ID:", req.params.id);
        
        // Check if user is subscribed to the course
        if (!user.subscription.includes(req.params.id)) {
          return res.status(400).json({
            message: "You have not subscribed to this course",
            details: "Please subscribe to access this course",
          });
        }

        res.json({ lectures });
      }
    );
  } catch (error) {
    console.error("Error fetching lectures:", error);
    res.status(500).json({
      message: error.message,
      details: "Internal server error occurred while fetching lectures",
    });
  }
};

module.exports = fetchLectures;
