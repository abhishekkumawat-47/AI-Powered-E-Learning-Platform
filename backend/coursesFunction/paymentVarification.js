const Courses = require("../models/courseModel");
const { userModel } = require("../models/userModel");
const crypto = require("crypto");
const Payment = require("../models/paymentModel");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const ProgressModel = require("../models/ProgressModel");
dotenv.config();

const paymentVarification = async (req, res) => {
  try {
    if (!req.headers.token) {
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

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
      req.body;
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");
    const isAuthentic = expectedSignature === razorpay_signature;
    if (isAuthentic) {
      await Payment.create({
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
      });


      const user = await userModel.findById(decoded.userid);

      const course = await Courses.findById(req.params.id);

      user.subscription.push(course._id);

      await ProgressModel.create({
        course: course._id,
        completedLectures: [],
        user: user._id,
      });

      console.log("Progress created")
      await user.save();
      res.status(200).json({
        message: "Course Purchased Successfully",
      });
    } else {
      return res.status(400).json({
        message: "Payment Failed",
      });
    }
  } catch (error) {
    console.error("Error in paymentVarification:", error);
    res.status(500).json({
      message: "An error occurred while processing the payment",
      error: error.message,
    });
  }
};

module.exports = paymentVarification;
