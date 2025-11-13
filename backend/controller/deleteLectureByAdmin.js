const Lectures = require("../models/lectureModel");
const { rm } = require('fs')
 
 
const deleteLecture = async (req, res) => {
    const lecture = await Lectures.findById(req.params.id);
  
    rm(lecture.video, () => {
      console.log("Video deleted");
    });
  
    await lecture.deleteOne();
  
    res.json({ message: "Lecture Deleted" });
};


module.exports = deleteLecture;