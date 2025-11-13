const Lectures = require("../models/lectureModel");
const { userModel } = require("../models/userModel");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const fetchOneLectures = async (req, res) => {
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


    const lecture = await Lectures.findById(req.params.id);

    if (user.role === "admin" || user.role === "superadmin") {
      return res.json({ lecture });
    }

    if (!user.subscription.includes(lecture.course))
      return res.status(400).json({
        message: "You have not subscribed to this course",
      });
    res.json({ lecture });
    })
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = fetchOneLectures;
