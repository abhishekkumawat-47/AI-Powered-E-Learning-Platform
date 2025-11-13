const Courses = require('../models/courseModel')

const getAllCourses = async (req,res) => {
    try {
        const courses = await Courses.find();
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

module.exports = getAllCourses;