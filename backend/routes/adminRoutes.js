const express = require('express');
const isLoggedIn = require('../middleware/isLoggedIn');
const isAdmin = require('../middleware/isAdmin');
const upload = require('../middleware/multer');
const createCourse = require('../controller/admin');
const addLectures = require('../controller/addLectureByAdmin');
const deleteLecture = require('../controller/deleteLectureByAdmin');
const deleteCourse = require('../controller/deleteCourseByAdmin');
const router = express.Router();
const getAllStats = require('../controller/getAllStatsByAdmin');
const getAllUsers = require('../controller/getAllUsers');
const UpdateRole = require('../controller/UpdateRole');


// Get all courses

router.post('/course/new', isLoggedIn , isAdmin , upload , createCourse );
router.post('/course/:id', isLoggedIn , isAdmin , upload , addLectures );

router.delete('/lecture/:id', isLoggedIn , isAdmin , deleteLecture)
router.delete('/cousre/:id', isLoggedIn , isAdmin , deleteCourse)

router.get('/stats', isLoggedIn , isAdmin  , getAllStats);
router.get('/users', isLoggedIn , isAdmin  , getAllUsers);

// Update user role by admin
router.put('/user/:id', isLoggedIn , isAdmin  , UpdateRole);

module.exports = router;