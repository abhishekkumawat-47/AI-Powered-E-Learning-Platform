import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-blue-50 to-green-100 pt-14"
    >
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">
            About Page
          </h1>
          <p className="text-xl md:text-2xl text-green-700 tracking-relaxed">
            Welcome to our About Page
          </p>
        </motion.div>

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-gradient-to-br from-blue-600 to-green-500 rounded-tl-[50px] rounded-tr-[50px] py-20"
        >
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl font-bold text-white mb-6">
                Web Academy
              </h1>
              <p className="text-lg text-blue-100 leading-relaxed xl:w-2/4 lg:w-3/4 mx-auto">
                The internet is your classroom, and curiosity is your best teacher.
              </p>
              <div className="flex mt-6 justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="w-16 h-1 rounded-full bg-green-300"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap justify-center gap-8"
            >
              {[
                {
                  icon: "book",
                  title: "Regular Classes",
                  description: "Whether you're a beginner looking to build a strong foundation or an advanced learner aiming to refine your expertise, With interactive lessons, real-world projects, and hands-on exercises, you can stay ahead in the tech industry."
                },
                {
                  icon: "brain",
                  title: "Concept Learning",
                  description: "A strong grasp of concepts makes problem-solving easier and boosts creativity. Whether in coding, engineering, or any tech field, deep learning of concepts leads to long-term success. Keep exploring, keep questioning, and keep growing"
                },
                {
                  icon: "code",
                  title: "Become Developer",
                  description: "Continuous learning, logical thinking, and creativity are the keys to success in development. Whether you're building websites, apps, or software, being a developer means turning imagination into reality"
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  className="w-full md:w-1/3 bg-white/10 backdrop-blur-sm rounded-xl shadow-xl p-6 transform transition-transform duration-300 hover:-translate-y-2"
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-200 to-green-200 flex items-center justify-center mb-6">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="w-8 h-8 text-blue-700"
                    >
                      {/* Icon SVGs remain unchanged */}
                    </motion.div>
                  </div>
                  <h2 className="text-xl font-semibold text-white mb-3">
                    {item.title}
                  </h2>
                  <p className="text-blue-100 leading-relaxed text-base">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="fixed bottom-8 left-1/2 -translate-x-1/2 z-10"
            >
              <Link
                to="/courses"
                className="bg-gradient-to-r from-blue-500 to-green-500 text-white md:px-8 md:py-4 px-6 py-3 rounded-xl md:text-lg text-md font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:from-blue-600 hover:to-green-600"
              >
                Get Started
              </Link>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default About;
