const Lectures = require("../models/lectureModel");
const Courses = require("../models/courseModel");
const { userModel } = require("../models/userModel");

const getAllStats = async (req, res) => {
  try {
    const totalCourses = (await Courses.find()).length;
    const totalLectures = (await Lectures.find()).length;
    const totalUsers = (await userModel.find()).length;

    const stats = {
      totalCourses: totalCourses,
      totalLectures: totalLectures,
      totalUsers: totalUsers,
    };

    res.json({
      stats,
      message: "All stats fetched successfully",
    });
  } catch (error) {
    return res.status(500).json({ error });
  }
};

module.exports = getAllStats;
