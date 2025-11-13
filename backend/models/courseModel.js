const mongoose = require('mongoose');

const courseSchema = mongoose.Schema({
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
    price: {
        type: Number,
        required: true,
        min: 0
    },
    duration: {
        type: Number,
        required: true,
      },
    createdBy: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 50
      },
    category: {
        type: String,
        required: true,
        enum: ['web development', 'app development' ,  'software development', 'data science', 'game development', 'artificial intelligence']
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    image: {
        type: String
    }
})


module.exports = mongoose.model('Courses', courseSchema);