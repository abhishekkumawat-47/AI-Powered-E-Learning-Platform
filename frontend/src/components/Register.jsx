import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { UserData } from "../context/UserContext";

const Register = () => {
  const navigate = useNavigate();
  const { BtnLoading, registerUser } = UserData();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    age: "",
    name: "",
    contact: "",
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    await registerUser(
      formData.name,
      formData.age,
      formData.contact,
      formData.email,
      formData.password,
      navigate
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="min-h-screen w-full py-28 flex flex-col gap-3 justify-center items-center bg-gradient-to-bl from-sky-200 to-blue-300"
    >
      <motion.div
        className="text-center md:text-4xl text-2xl font-bold text-black drop-shadow-lg mb-8"
        animate={{ y: [20, 0], opacity: [0, 1] }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Register Page
      </motion.div>

      <div className="md:w-1/2 w-fit 2xl:w-1/4 h-fit p-10 rounded-xl  bg-gradient-to-b from-white to-white shadow-sm shadow-sky-300 backdrop-blur-md">
        <form onSubmit={submitHandler} className="max-w-md mx-auto space-y-8">
          <motion.div
            className="relative z-0 w-full mb-7 group"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <input
              value={formData.email}
              onChange={handleChange}
              type="email"
              name="email"
              id="email"
              className="block py-2.5 px-0 w-full md:text-md text-black bg-transparent border-0 border-b-2 border-black/50 appearance-none
                       dark:text-black dark:border-black/50 dark:focus:border-black/50 focus:outline-none focus:ring-0 focus:border-black/50 peer
                       placeholder:text-transparent"
              required
            />
            <label
              htmlFor="email"
              className="peer-focus:font-medium absolute md:text-md text-black dark:text-black duration-300 transform -translate-y-6
                       scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-black
                       peer-focus:dark:text-black peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
                       peer-focus:scale-75 peer-focus:-translate-y-6 transition-all"
            >
              Email address
            </label>
          </motion.div>

          <motion.div
            className="relative z-0 w-full mb-7 group"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <input
              value={formData.password}
              onChange={handleChange}
              type="password"
              name="password"
              id="password"
              className="block py-2.5 px-0 w-full md:text-md text-black bg-transparent border-0 border-b-2 border-black/50 appearance-none
                       dark:text-black dark:border-black/50 dark:focus:border-black/50 focus:outline-none focus:ring-0 focus:border-black/50 peer
                       placeholder:text-transparent"
              required
            />
            <label
              htmlFor="password"
              className="peer-focus:font-medium absolute md:text-md text-black dark:text-black duration-300 transform -translate-y-6
                       scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-black
                       peer-focus:dark:text-black peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
                       peer-focus:scale-75 peer-focus:-translate-y-6 transition-all"
            >
              Password
            </label>
          </motion.div>

          <motion.div
            className="relative z-0 w-full mb-7 group"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <input
              value={formData.name}
              onChange={handleChange}
              type="text"
              name="name"
              id="name"
              className="block py-2.5 px-0 w-full md:text-md text-black bg-transparent border-0 border-b-2 border-black/50 appearance-none
                       dark:text-black dark:border-black/50 dark:focus:border-black/50 focus:outline-none focus:ring-0 focus:border-black/50 peer
                       placeholder:text-transparent"
              required
            />
            <label
              htmlFor="name"
              className="peer-focus:font-medium absolute md:text-md text-black dark:text-black duration-300 transform -translate-y-6
                       scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-black
                       peer-focus:dark:text-black peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
                       peer-focus:scale-75 peer-focus:-translate-y-6 transition-all"
            >
              Name
            </label>
          </motion.div>

          <motion.div
            className="relative z-0 w-full mb-7 group"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <input
              value={formData.age}
              onChange={handleChange}
              type="number"
              name="age"
              id="age"
              className="block py-2.5 px-0 w-full md:text-md text-black bg-transparent border-0 border-b-2 border-black/50 appearance-none
                       dark:text-black dark:border-black/50 dark:focus:border-black/50 focus:outline-none focus:ring-0 focus:border-black/50 peer
                       placeholder:text-transparent"
              required
            />
            <label
              htmlFor="age"
              className="peer-focus:font-medium absolute md:text-md text-black dark:text-black duration-300 transform -translate-y-6
                       scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-black
                       peer-focus:dark:text-black peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
                       peer-focus:scale-75 peer-focus:-translate-y-6 transition-all"
            >
              Your Age
            </label>
          </motion.div>

          <motion.div
            className="relative z-0 w-full mb-7 group"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <input
              value={formData.contact}
              onChange={handleChange}
              type="tel"
              pattern="[0-9]{3}[0-9]{3}[0-9]{4}"
              name="contact"
              id="phone"
              className="block py-2.5 px-0 w-full md:text-md text-black bg-transparent border-0 border-b-2 border-black/50 appearance-none
                       dark:text-black dark:border-black/50 dark:focus:border-black/50 focus:outline-none focus:ring-0 focus:border-black/50 peer
                       placeholder:text-transparent"
              required
            />
            <label
              htmlFor="phone"
              className="peer-focus:font-medium absolute md:text-md text-black dark:text-black duration-300 transform -translate-y-6
                       scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-black
                       peer-focus:dark:text-black peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0
                       peer-focus:scale-75 peer-focus:-translate-y-6 transition-all"
            >
              Phone number
            </label>
          </motion.div>

          <motion.button
            type="submit"
            disabled={BtnLoading}
            className="text-white bg-gradient-to-bl from-blue-400 to-blue-600 hover:bg-slate-200 focus:ring-4 focus:outline-none focus:ring-slate-200 font-medium rounded-lg
                     md:text-md w-full sm:w-auto xl:px-24 md:px-10 px-10 py-2.5 text-center dark:bg-slate-200 dark:hover:bg-slate-200
                     dark:focus:ring-slate-200 transition-all duration-300 ease-in-out cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {BtnLoading ? "Please Wait..." : "Register"}
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
};

export default Register;