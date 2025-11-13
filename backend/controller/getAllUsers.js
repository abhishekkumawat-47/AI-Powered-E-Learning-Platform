const { userModel } = require("../models/userModel");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();



const getAllUsers = async (req, res) => {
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


        const users = await userModel.find({_id : {$ne : req.user._id}}).select(
            "-password"
        )

        res.json({users});

    } catch (error) {
        return res.status(500).json({ error });
    }
}

module.exports = getAllUsers;