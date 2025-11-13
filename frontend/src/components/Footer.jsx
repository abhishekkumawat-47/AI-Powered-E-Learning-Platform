import React from "react";
import { motion } from "framer-motion";
import { HiComputerDesktop } from "react-icons/hi2";
import { FaFacebook, FaTwitter } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { IoLogoLinkedin } from "react-icons/io5";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-t from-black to-slate-500 text-white body-font overflow-hidden">
      {/* Mirror Effect Background */}
      <div className="absolute top-1/2 left-0 w-full h-full opacity-20 blur-lg transform scale-y-[-1] bg-gradient-to-t from-transparent to-slate-500"></div>

      {/* Animated Footer Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative container px-5 py-8 mx-auto flex items-center sm:flex-row flex-col"
      >
        {/* Logo & Title */}
        <a className="flex title-font font-semibold items-center md:justify-start justify-center text-white">
          <HiComputerDesktop size={24} fill="white" />
          <span className="ml-3 text-xl">WebAcademy</span>
        </a>

        {/* Copyright Text */}
        <p className="text-sm text-slate-400 sm:ml-4 sm:pl-4 sm:border-l-2 sm:border-gray-200 sm:py-2 sm:mt-0 mt-4">
          © {year} WebAcademy —
          <a
            href="https://www.linkedin.com/in/abhishek-kumawat-7b90a6292/"
            className="text-white ml-1 hover:text-slate-300"
            rel="noopener noreferrer"
            target="_blank"
          >
            @abhishek47
          </a>
        </p>

        {/* Social Media Icons */}
        <span className="inline-flex sm:ml-auto sm:mt-0 mt-4 justify-center sm:justify-start">
          <a className="text-white hover:text-slate-300">
            <FaFacebook size={20} />
          </a>
          <a className="ml-3 text-white hover:text-slate-300">
            <FaTwitter size={20} />
          </a>
          <a className="ml-3 text-white hover:text-slate-300">
            <RiInstagramFill size={20} />
          </a>
          <a className="ml-3 text-white hover:text-slate-300">
            <IoLogoLinkedin size={20} />
          </a>
        </span>
      </motion.div>
    </footer>
  );
};

export default Footer;
