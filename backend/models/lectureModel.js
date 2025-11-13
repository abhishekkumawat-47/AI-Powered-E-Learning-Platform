const mongoose = require('mongoose');

const lectureModel = mongoose.Schema({
    title: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 50
    },
    description: {
        type: String,
        required: true,
        minlength: 5,
        maxlength: 2000
    },
    video: {
        type: String,
        required: true,
      },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Courses",
        required: true,
      },
    createdAt: {
        type: Date,
        default: Date.now
    }
})


module.exports = mongoose.model('Lectures', lectureModel);