const Lectures = require("../models/lectureModel");
const fs = require("fs");
const { promisify } = require("util");
const Courses = require("../models/courseModel");
const { userModel } = require("../models/userModel");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const path = require('path');




// ------------------------------------- WORKING --------------------------------------


const unlinkAsync = promisify(fs.unlink); // promisified unlink method

const deleteCourse = async (req, res) => {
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

    const course = await Courses.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    console.log("Course image:", course.image);

    // Delete course image
if (course.image) {
  try {
    const imagePath = path.join(__dirname, '..', course.image);
    console.log("Attempting to delete image at path:", imagePath);
    
    if (fs.existsSync(imagePath)) {
      await unlinkAsync(imagePath);
      console.log("Image deleted successfully:", imagePath);
    } else {
      console.log("Image file not found at path:", imagePath);
    }
  } catch (error) {
    console.error("Error deleting course image:", error);
    // Continue with deletion even if image removal fails
  }
} else {
  console.log("No image path associated with this course");
}



    // Find and delete associated lectures
    const lectures = await Lectures.find({ course: course._id });
    for (const lecture of lectures) {
      if (lecture.video) {
        try {
          await unlinkAsync(lecture.video);
          console.log("Video deleted:", lecture.video);
        } catch (error) {
          console.error(`Error deleting video for lecture ${lecture._id}:`, error);
        }
      }
    }

    // Delete lectures and course
    await Lectures.deleteMany({ course: course._id });
    await Courses.findByIdAndDelete(req.params.id);

    // Update user subscriptions
    await userModel.updateMany(  // unsubscribe from user subscriptions 
      { subscription: req.params.id },
      { $pull: { subscription: req.params.id } }
    );

    res.json({ message: "Course deleted successfully" });
  } catch (error) {
    console.error("Error in deleteCourse:", error);
    res.status(500).json({ 
      message: "An error occurred while deleting the course",
      error: error.message 
    });
  }
};



module.exports = deleteCourse;