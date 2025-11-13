const Courses = require("../models/courseModel");
const Lectures = require("../models/lectureModel");
const addLectures = async (req, res) => {
  try {
    const course = await Courses.findById(req.params.id);
    if (!course)
      return res.status(404).json({ message: "No Course with this id" });
    const { title, description } = req.body;
    const video = req.file;
    const lecture = await Lectures.create({
      title,
      description,
      video: video.path,
      course: course._id,
    });
    res.status(201).json({
      message: "Lecture Added",
      lecture,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = addLectures;
