import React from "react";
import { motion } from "framer-motion";
import { CourseData } from "../context/CourseContext";
import CourseCard from "../components/CourseCard";

const Dashboard = ({ user }) => {
  const { mycourses } = CourseData();

  if (user.role === "admin" || user.role === "superadmin") {
    return (
      <motion.div 
        initial={{ opacity: 0, y: -10 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }}
        className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-green-400 to-green-900 p-8 text-white text-3xl font-bold shadow-lg "
      >
        Admin and Superadmin Dashboard
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial="hidden" 
      animate="visible" 
      variants={containerVariants} 
      className="min-h-screen bg-gray-100 p-8"
    >
      <h2 className="text-4xl font-bold text-center text-green-900 mb-6 drop-shadow-md py-20 ">
        All Enrolled Courses
      </h2>
      <div className="flex flex-wrap justify-center gap-6">
        {mycourses && mycourses.length > 0 ? (
          mycourses.map((course) => (
            <motion.div 
              key={course._id} 
              variants={itemVariants}
              className="shadow-lg rounded-lg hover:shadow-2xl shadow-gray-300 transition-shadow linear overflow-hidden"
            >
              <CourseCard course={course} />
            </motion.div>
          ))
        ) : (
          <p className="text-lg text-gray-700 font-semibold text-center p-5 bg-white shadow-md rounded-lg">
            No courses enrolled yet
          </p>
        )}
      </div>
    </motion.div>
  );
};

// Animation variants remain unchanged
const containerVariants = {
  hidden: { opacity: 1, scale: 1 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      delayChildren: 0.2,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5 , easeInOut: true}
  },
};

export default Dashboard; 