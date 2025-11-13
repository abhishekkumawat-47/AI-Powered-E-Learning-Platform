import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserData } from "../context/UserContext";
import { motion } from "framer-motion";

const Login = () => {
  const navigate = useNavigate()
  const { BtnLoading , loginUser } = UserData()
  const [email , setEmail] = useState("")
  const [password, setPassword] = useState("")

  const submitHandler = async (e) => {
    e.preventDefault()
    await loginUser(email, password,navigate)
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen w-full bg-gradient-to-t from-white to-blue-500 flex flex-col gap-3 justify-center items-center p-4"
    >
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center text-4xl text-white font-bold mb-8"
      >
        Welcome Back
      </motion.div>
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-md bg-gradient-to-t from-white to-white rounded-lg shadow-xl overflow-hidden"
      >
        <div className="p-8 ">
          <h2 className="text-2xl font-semibold text-gray-700 text-center">Login to your account</h2>
          <form className="mt-8 space-y-6" onSubmit={submitHandler}>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-gray-700 block mb-2">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 text-gray-700 rounded-md text-sm shadow-sm placeholder-gray-400
                           focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="text-sm font-medium text-gray-700 block mb-2">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 text-gray-700 rounded-md text-sm shadow-sm placeholder-gray-400
                           focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                placeholder="••••••••"
                required
              />
            </div>
            <div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={BtnLoading}
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                {BtnLoading ? "Please Wait..." : "Sign in"}
              </motion.button>
            </div>
          </form>
        </div>
        <div className="px-8 py-4 bg-gray-50 border-t border-gray-100">
          <p className="text-xs text-gray-600 text-center">
            Don't have an account?{" "}
            <Link to="/register" className="font-semibold text-green-600 hover:text-green-500">
              Register
            </Link>
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Login;
