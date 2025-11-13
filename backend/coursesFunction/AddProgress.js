const ProgressModel = require("../models/ProgressModel");
const { userModel } = require("../models/userModel");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const AddProgress = async (req,res) => {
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

        const progress = await ProgressModel.findOne({
            user: user._id,
            course: req.query.course
        })
        
        // console.log(req.query.lectureId)
        
        if(progress.completedLectures.includes(req.query.lectureId)){
                return res.json({
                    message : "Progress recorded",
                });
        }

        progress.completedLectures.push(req.query.lectureId);

        await progress.save();

        return res.status(201).json({
            message : "new Progress added",
        });

    } catch (error) {
        return res.status(403).json({
            message : error.message,
        })
    }
}


module.exports = AddProgress;