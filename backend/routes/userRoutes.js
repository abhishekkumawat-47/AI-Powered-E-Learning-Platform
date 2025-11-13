const express = require("express");
const router = express.Router();
const isLoggedIn = require('../middleware/isLoggedIn');
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { userModel, validateModel } = require("../models/userModel");

const dotenv = require("dotenv");
const AddProgress = require("../coursesFunction/AddProgress");
const GetAllProgress = require("../coursesFunction/GetAllProgress");
dotenv.config(); // for using dotenv file

router.get("/login", (req, res) => {  //working
  try {
    res.send("login User Page");
  } catch (error) {
    next(error);
  }
});

router.post("/login", async (req, res, next) => { //working
  try {
    let { email, password } = req.body;
    console.log(email, password);
    if (!email || !password){
      return res.status(400).json({
        message: "Fill All Fields",
      });
    }
    let user = await userModel.findOne({ email });
    if (!user){
      return res.status(400).json({
        message: "No User with this email , Register First",
      });

    } 
    bcrypt.compare(password, user.password, function (err, result) {
      if (result) {
        let token = jwt.sign(
          { email, userid: user._id },
          process.env.JWT_SEC
        );        
        res.cookie('token', token, { httpOnly: true, secure: true, maxAge: 3600000 }); // 1 hour expiration
        res.json({
          message: `Welcome back ${user.name}`,
          token,
          user,
        });
      } else{
       return res.status(400).json({
        message: "Invalid Credentials"
      });
      }
    });
  } catch (error) {
    next(error);
  }
});

router.get("/register", (req, res, next) => { //working
  try {
    res.send("Register User Page");
  } catch (error) {
    next(error);
  }
});

// Backend route
router.post("/register", async (req, res, next) => {
  try {
    const { name, email, contact, age, password } = req.body;
    
    const error = validateModel({ name, email, contact, age, password });
    if (error) {
      return res.status(400).json({ message: error.message });
    }

    const userExist = await userModel.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User Already exists" });
    }

    bcrypt.genSalt(12, async (err, salt) => {
      if (err) {
        return res.status(500).json({ message: "Server error" });
      }
      
      bcrypt.hash(password, salt, async (err, hash) => {
        if (err) {
          return res.status(500).json({ message: "Server error" });
        }

        const user = await userModel.create({
          name,
          email,
          contact,
          age,
          password: hash
        });

        const token = jwt.sign(
          { email: user.email, userid: user._id },
          process.env.JWT_SEC,
          { expiresIn: '1h' }
        );

        res.cookie("token", token, {
          expires: new Date(Date.now() + 3600000),
          httpOnly: true
        });

        res.status(200).json({
          message: "Registration successful",
          token,
          user: {
            name: user.name,
            email: user.email
          }
        });
      });
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.get('/me', isLoggedIn, async (req, res) => {
  try {
    // Since isLoggedIn middleware already verified token and set req.user,
    // we can use req.user.userid directly
    const user = await userModel.findById(req.user.userid, {
      password: 0, // Exclude password from response
      __v: 0,      // Exclude version field
      createdAt: 0,
      updatedAt: 0
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        user: null
      });
    }

    res.json({
      user,
      tokenExpiration: req.user.exp * 1000 // Convert to milliseconds
    });
  } catch (error) {
    console.error("Error in /me route:", error.message, {
      userId: req.user?.userid
    });
    
    if (error.name === 'CastError') {
      return res.status(400).json({
        message: "Invalid user ID"
      });
    }

    res.status(500).json({
      message: "Internal server error"
    });
  }
});

router.post("/logout", function (req, res) { // working
  res.cookie("token", "", { expires: new Date(0), httpOnly: true, secure: true });
  res.status(200).json({ message: "Logout successful" });
});

router.post("/progress" , isLoggedIn , AddProgress);
router.get("/progress" , isLoggedIn , GetAllProgress);


router.use((err, req, res, next) => { // working
  console.error(err.message);
  return res.status(400).json({
    message: err.message,
  });
});

module.exports = router;
