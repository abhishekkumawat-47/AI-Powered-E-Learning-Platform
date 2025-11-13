const Courses = require("../models/courseModel");
const { userModel } = require("../models/userModel");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();


const getMyCourses = async (req, res) => {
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

    //console.log(user.subscription);

    const courses = await Courses.find({_id : user.subscription});
    if (!courses) {
      return res.status(404).json({ message: "Course not found" });
    }


    res.json({
        courses
    })


  } catch (error) {
    res.status(500).json({ 
      error: error.message 
    });
  }
};



module.exports = getMyCourses;