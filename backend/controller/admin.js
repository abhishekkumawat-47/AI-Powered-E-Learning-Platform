const Courses = require('../models/courseModel');



const createCourse = async (req, res) => {
  try {
    const {
      title,
      createdBy,
      description,
      duration,
      category,
      price,
      createdAt
    } = req.body;

    const image = req.file;

    if (!image) {
      return res.status(400).json({ message: "No image uploaded" });
    }

    const newCourse = await Courses.create({
      title,
      createdBy,
      description,
      duration,
      category,
      price,
      createdAt,
      image: image.path
    });

    res.status(201).json({ 
      message: "Course created successfully",
      data: newCourse
    });
  } catch (error) {
    console.error("Error creating course:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = createCourse;

