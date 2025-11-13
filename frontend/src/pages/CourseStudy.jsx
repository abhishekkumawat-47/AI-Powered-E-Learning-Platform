import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { CourseData } from "../context/CourseContext";
import { server } from "../main";

const CourseStudy = ({ user }) => {
  const params = useParams();
  const { fetchCourse, course } = CourseData();
  const navigate = useNavigate();

  // Handle unauthorized access
  useEffect(() => {
    if (user && (user.role !== "admin" && user.role !== "superadmin") && !user.subscription.includes(params.id)) {
      navigate("/");
    }
  }, [user, params.id]);

  // Fetch course data when params change
  useEffect(() => {
    fetchCourse(params.id);
  }, [params.id]);

  // Handle loading state
  if (!course || !course.course) {
    return (
      <div className="flex items-center justify-center h-[80vh] animate-[pulse_2s_ease-in-out]">
        <div className="text-2xl font-bold">Loading...</div>
      </div>
    );
  }

  // Destructure course data safely
  const { course: courseData } = course;

  return (
    <div className="min-h-screen bg-gradient-to-br flex justify-center items-center flex-wrap from-blue-200 to-violet-200 py-20">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Course Image with Modern Effects */}
          <div className="relative group">
            <div className="aspect-video rounded-xl overflow-hidden shadow-2xl
                          bg-gradient-to-br from-blue-600 to-purple-600
                          group-hover:scale-105 transition-transform duration-500
                          animate-[fade-in-down_0.5s_ease-out]">
              <img
                src={`${server}/${courseData.image}`}
                alt={courseData.title}
                className="w-full h-full object-cover transition-transform duration-500
                          group-hover:scale-110"
              />
            </div>
          </div>

          {/* Course Information */}
          <div className="relative bg-white/10 backdrop-blur-lg rounded-xl
                        shadow-xl border border-white/20 p-8
                        animate-[fade-in-up_0.5s_ease-out]">
            <h1 className="md:text-4xl text-3xl font-bold mb-6 text-black/90
                          animate-[slide-in-from-left_0.5s_ease-out] text-center uppercase">
              {courseData.title}
            </h1>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 justify-center">
                <span className="px-4 py-2 bg-purple-600/20 rounded-full text-purple-800
                              text-sm font-medium">
                  {courseData.category}
                </span>
                <span className="text-black/70 text-sm text-center">
                  Instructor - <span className="font-bold">{courseData.createdBy}</span>
                </span>
              </div>
              
              <p className="text-black/80 leading-relaxed text-center">
                {courseData.description}
              </p>
            </div>

            {/* Modern CTA Button with Gradient Background */}
            <div className="flex justify-center">
              <Link
                to={`/lectures/${courseData._id}`}
                className="inline-block px-8 py-3 lg:px-8 lg:py-3 md:text-lg md:px-6 md:py-2 rounded-lg
                          bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600
                          text-white/90 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700
                          transition-all duration-300 ease-in-out
                          transform hover:-translate-y-1 hover:shadow-lg
                          shadow-blue-900/20 animate-[fade-in-up_0.5s_ease-out]
                          group"
              >
                <span className="relative z-10">Start Learning</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseStudy;