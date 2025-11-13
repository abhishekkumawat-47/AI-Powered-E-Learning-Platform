import React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-blue-50 to-green-100 pt-20"
    >
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 drop-shadow-lg"
          >
            Welcome To WebAcademy
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-700 mb-8"
          >
            Learn from the best, grow your skills.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="inline-block"
          >
            <Link
              to="/courses"
              className="bg-gradient-to-br from-blue-600 to-green-500 text-white md:px-8 md:py-4 px-6 py-3 rounded-xl md:text-lg text-md font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-green-600"
            >
              Get Started
            </Link>
          </motion.div>
        </motion.div>
      </div>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="bg-gradient-to-br from-blue-600 to-green-500 py-20 rounded-tl-[50px] rounded-tr-[50px] text-white"
      >
        <div className="container mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="text-3xl md:text-5xl font-bold text-center mb-12"
          >
            Testimonials
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col md:flex-row justify-center items-center gap-8"
          >
            {["Vansh Sharma", "Alper Kamu"].map((name, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 + index * 0.2 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl shadow-xl w-64 md:w-96 p-6 transform transition-transform duration-300 hover:-translate-y-2"
              >
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 1 + index * 0.2 }}
                  className="text-lg mb-6 text-gray-100"
                >
                  {index === 0
                    ? "I never thought online learning could be this effective. The interactive sessions and practical exercises made complex topics easy to understand."
                    : "This platform has transformed the way I learn. The courses are engaging, the teachers are supportive, and I feel more confident in achieving my academic goals."}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 1.2 + index * 0.2 }}
                  className="flex items-center gap-4"
                >
                  <img
                    src={`https://dummyimage.com/100x100`}
                    alt="testimonial"
                    className="w-12 h-12 rounded-full object-cover border-2 border-white"
                  />
                  <div>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: 1.3 + index * 0.2 }}
                      className="font-semibold text-lg text-white"
                    >
                      {name}
                    </motion.span>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: 1.4 + index * 0.2 }}
                      className="text-sm text-gray-300"
                    >
                      {index === 0 ? "UI Developer" : "Designer"}
                    </motion.p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>
    </motion.div>
  );
};

export default Home;