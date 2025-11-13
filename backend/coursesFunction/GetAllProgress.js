const ProgressModel = require("../models/ProgressModel");
const Lectures = require("../models/lectureModel");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const { userModel } = require("../models/userModel");
dotenv.config();

const GetAllProgress = async (req, res) => {
  try {
    if (!req.headers.token) {   // for finding user 
      return res.status(401).json({
        message: "No token provided",
        details: "Authorization token is required to proceed.",
      });
    }
    const decoded = await new Promise((resolve, reject) => {
      jwt.verify(req.headers.token, process.env.JWT_SEC, (err, decoded) => {
        if (err) reject(new Error("Invalid token"));
        else resolve(decoded);
      });
    });
    const user = await userModel.findById(decoded.userid);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }


    // Validate course query parameter
    if (!req.query.course) {
      return res.status(400).json({
        message: "Course ID is required",
        details: "Please provide a valid course ID in the query parameters",
      });
    }
    if (!user._id) {
      return res.status(400).json({
        message: "User ID is required",
        details: "Please provide a valid User ID in the query parameters",
      });
    }
    
    // Get progress data
    const progress = await ProgressModel.findOne({
      user: user._id,
      course: req.query.course,
    });



    if (!progress) {
      return res.status(404).json({
        message: "No progress found",
        details: "Progress data not found for this course",
      });
    }

    //console.log(progress);

    // Get course lectures
    const allLectures = await Lectures.find({ course: req.query.course });
    const completedLectures = progress.completedLectures.length;
    const courseProgressPercentage = (completedLectures * 100) / allLectures.length;

    // Return formatted response
    return res.json({
      data: {
        courseProgressPercentage,
        completedLectures,
        totalLectures: allLectures.length,
        progress,
      },
    });
  } catch (error) {
    console.error("Error in GetAllProgress:", error);
    return res.status(500).json({
      success: false,
      message: "An error occurred while retrieving progress",
      error: error.message,
    });
  }
};

module.exports = GetAllProgress;