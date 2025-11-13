import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserData } from "../context/UserContext";
import { motion } from "framer-motion";

const Account = ({ user }) => {
  const { logoutHandler } = UserData();
  const navigate = useNavigate();
  
  const logout = async () => {
    await logoutHandler(navigate);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring", 
        stiffness: 100, 
        damping: 15 
      }
    }
  };

  const buttonVariants = {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 }
  };

  return (
    <>
      {user && (
        <div className="min-h-screen w-full py-44 flex justify-center items-center bg-gradient-to-bl from-green-50 to-green-200">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className="max-w-md w-full mx-4 relative"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full p-1"
            >
              <div className="bg-white dark:bg-gray-800 rounded-full p-3">
                <motion.div 
                  whileHover={{ rotate: 10 }}
                  className="md:text-4xl text-3xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent"
                >
                  {user.name.charAt(0).toUpperCase()}
                </motion.div>
              </div>
            </motion.div>
            
            <div className="bg-gradient-to-bl from-green-200 to-slate-700 rounded-2xl shadow-xl p-8 pt-16 mt-8">
              <motion.h1 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="md:text-3xl text-2xl font-bold text-center mb-8 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent"
              >
                My Profile
              </motion.h1>
              
              <motion.div 
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mb-6 p-4 rounded-xl bg-green-50 dark:bg-green-900/30"
              >
                <p className="text-sm text-green-600 dark:text-green-400 uppercase font-semibold mb-1">Name</p>
                <p className="md:text-xl text-lg   font-bold text-gray-800 dark:text-white">{user.name}</p>
              </motion.div>
              
              <motion.div 
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1 }}
                className="mb-8 p-4 rounded-xl bg-green-50 dark:bg-green-900/30"
              >
                <p className="text-sm text-green-600 dark:text-green-400 uppercase font-semibold mb-1">Email</p>
                <p className="md:text-xl text-md  font-bold text-gray-800 dark:text-white">{user.email}</p>
              </motion.div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <motion.button
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={() => navigate(`/${user._id}/dashboard`)}
                  className="flex items-center cursor-pointer justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-lg shadow-green-500/20 transition-all"
                >
                  <span>Dashboard</span>
                  <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
                
                {(user.role === "superadmin"  || user.role === "admin") && (
                  <motion.button
                    variants={buttonVariants}
                    whileHover="hover"
                    whileTap="tap"
                    onClick={() => navigate(`/admin/dashboard`)}
                    className="flex cursor-pointer items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-lg shadow-blue-500/20 transition-all"
                  >
                    <span>Admin Panel</span>
                    <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.button>
                )}
              </div>
              
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="mt-8"
              >
                <motion.button
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={logout}
                  className="w-full cursor-pointer flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold shadow-lg shadow-red-500/20 transition-all"
                >
                  <span>Logout</span>
                  <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default Account;