import React from "react";
import { CourseData } from "../context/CourseContext";
import CourseCard from "../components/CourseCard";
import { motion } from "framer-motion";

const Courses = () => {
  const { courses } = CourseData();

  return (
    <div className="min-h-screen bg-gradient-to-t from-slate-100 to-slate-300 flex flex-col items-center py-24 px-4">
      {/* Heading Animation */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="mb-12 flex flex-col text-center"
      >
        <h1 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-blue-500 to-green-600">
          Available Courses
        </h1>
        
        {/* Animated Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-1 w-full mt-2 bg-green-800 shadow-[0_0_10px_rgba(255,255,255,0.5)]"
        />
      </motion.div>

      {/* Courses Section */}
      {courses.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", bounce: 0.5 }}
          className="text-white text-center font-bold text-xl"
        >
          No courses found.
        </motion.div>
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2, // Staggering effect for course cards
              },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-10"
        >
          {courses.map((course) => (
            <motion.div
              key={course._id}
              variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
            >
              <CourseCard course={course} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default Courses;
