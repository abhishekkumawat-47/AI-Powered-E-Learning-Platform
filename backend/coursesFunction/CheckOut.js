const Courses = require("../models/courseModel");
const { userModel } = require("../models/userModel");
const Razorpay = require("razorpay"); // Add this line
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

// Initialize Razorpay instance
const razorpayInstance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

const checkout = async (req, res) => {
  try {
    if (!req.headers.token) {
      return res.status(401).json({
        message: "No token provided",
        details: "Authorization token is required to proceed.",
      });
    }
    
    const decoded = jwt.verify(req.headers.token, process.env.JWT_SEC);
    const user = await userModel.findById(decoded.userid);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    const course = await Courses.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    
    if (user.subscription.includes(course._id)) {
      return res.status(400).json({
        message: "You already have this course"
      });
    }
    
    const options = {
      amount: Number(course.price * 100),
      currency: "INR",
      receipt: `course_${course._id}`, // Add unique receipt ID
      payment_capture: 1 // Auto-capture payments
    };
    
    const order = await razorpayInstance.orders.create(options);
    res.status(201).json({
      order,
      course,
    });
  } catch (error) {
    console.error('Checkout Error:', error);
    res.status(500).json({
      message: "Payment initialization failed",
      error: error.message
    });
  }
};

module.exports = checkout;