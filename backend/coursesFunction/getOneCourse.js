const Courses = require('../models/courseModel')

const getOneCourse = async (req, res) => {
    try {
      const course = await Courses.findById(req.params.id);
      
      if (!course) {
        return res.status(404).json({
          error: {
            message: 'Course not found',
            courseId: req.params.id
          }
        });
      }
  
      // Wrap the course data in a 'course' property
      res.json({
        course: {
          ...course.toObject() // Convert mongoose document to plain object
        },
        error: null
      });
    } catch (error) {
      console.error('Backend error:', error);
      res.status(500).json({
        error: {
          message: 'Failed to fetch course'
        }
      });
    }
  };

  module.exports = getOneCourse;