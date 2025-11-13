import React from "react";
import { server } from "../main";
import { MdDelete } from "react-icons/md";
import { UserData } from "../context/UserContext";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { CourseData } from "../context/CourseContext";
import { motion } from "framer-motion";

const CourseCard = ({ course }) => {
  const { isAuth, user } = UserData();
  const { fetchCourses } = CourseData();
  const navigate = useNavigate();

  const deleteHandler = async (id) => {
    if (confirm("Are you sure you want to delete this course?")) {
      try {
        const { data } = await axios.delete(`${server}/user/cousre/${id}`, {
          headers: {
            token: localStorage.getItem("token"),
          },
        });
        
        toast.success(data.message);
        fetchCourses();
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to delete course");
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.00 }}
      transition={{ duration: 0.3 }}
      className="max-w-2xl rounded-xl shadow-lg bg-white overflow-hidden hover:shadow-2xl transform transition-all duration-300"
    >
      {/* Image Section */}
      <Link to="#" className="block relative">
        <img
          className="w-full h-48 object-cover cursor-auto rounded-t-xl transition-transform duration-300 hover:scale-100"
          src={`${server}/${course.image}`}
          alt={course.title}
          loading="lazy"
        />
        <div className="absolute top-2 right-2 bg-white text-green-800 text-xs font-semibold px-3 py-1 rounded-full shadow-md">
          {course.category}
        </div>
      </Link>

      {/* Content Section */}
      <div className="p-5">
        <h5 className="text-xl font-bold text-gray-900 text-center mb-2">
          {course.title}
        </h5>
        <p className="text-sm text-gray-700 text-center mb-1">Duration: {course.duration} weeks</p>
        <p className="text-sm text-gray-700 text-center">Instructor: <span className="font-semibold">{course.createdBy}</span></p>

        {/* Button Section */}
        <div className="flex justify-between items-center mt-4">
          <p className="text-lg font-bold text-green-700">₹{course.price}</p>
          {isAuth ? (
            (user?.role !== "admin" && user?.role !== "superadmin") ? (
              user.subscription.includes(course._id) ? (
                <motion.button
                  onClick={() => navigate(`/course/study/${course._id}`)}
                  className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition cursor-pointer "
                >
                  Study 
                </motion.button>
              ) : (
                <motion.button
                  onClick={() => navigate(`/course/${course._id}`)}
                  className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition  cursor-pointer "
                >
                  More 
                </motion.button>
              )
            ) : (
              <motion.button
                onClick={() => navigate(`/course/study/${course._id}`)}
                className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 transition cursor-pointer "
              >
                Study 
              </motion.button>
            )
          ) : (
            <motion.button
              onClick={() => navigate("/login")}
              className="px-4 py-2 bg-green-700 text-white flex  rounded-lg hover:bg-green-800 transition cursor-pointer "
            >
              More 
            </motion.button>
          )}
        </div>

        {/* Admin Delete Button */}
        {(user?.role === "admin" || user?.role === "superadmin") && (
          <motion.button
            onClick={() => deleteHandler(course._id)}
            className="mt-3 w-full py-2 bg-red-600 text-white rounded-lg hover:bg-red-700  cursor-pointer transition flex justify-center items-center gap-1"
          >
            Delete <MdDelete />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default CourseCard;
