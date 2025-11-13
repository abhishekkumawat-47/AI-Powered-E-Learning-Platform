import React, { useState, useEffect } from "react";
import { HiComputerDesktop } from "react-icons/hi2";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { UserData } from "../context/UserContext";

const Navbar = ({ isAuth }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const { logoutHandler } = UserData();
  const navigate = useNavigate();

  const logout = async () => {
    await logoutHandler(navigate);
  };

  const closeToggle = () => {
    setIsMenuOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`
        fixed top-0 left-0 w-full z-50
        bg-transparent border-gray-100
        rounded-bl-xl rounded-br-xl 
        transition-all duration-300 ease-in-out
        ${isScrolled ? "shadow-lg" : "shadow-sm"}
      `}
      style={{
        backdropFilter: isScrolled ? "blur(8px)" : "none",
        WebkitBackdropFilter: isScrolled ? "blur(8px)" : "none",
        transform: "perspective(1px) translateZ(0)",
        backfaceVisibility: "hidden"
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="max-w-screen-2xl flex flex-wrap items-center justify-between mx-auto p-4">
        <Link
          to="/"
          className="flex items-center md:space-x-3 space-x-1  rtl:space-x-reverse pr-1"
        >
          <HiComputerDesktop  fill="black" className="text-2xl" />
          <span className="self-center md:text-2xl text-xl font-semibold sm:text-lg whitespace-nowrap dark:text-black">
            WebAcademy
          </span>
        </Link>

        <div className="flex md:order-2 space-x-3 text-center md:space-x-0 rtl:space-x-reverse">
          {isAuth ? (
            <Link
              onClick={logout}
              className="text-white mt-2 hover:text-white cursor-pointer bg-black rounded-full focus:ring-1 focus:outline-none
                       focus:ring-white dark:focus:ring-white
                       font-semibold duration-100 transition-all ease-in-out text-sm md:px-5 px-3 md:py-2.5 py-1.5 text-center me-2 mb-2"
            >
              LogOut
            </Link>
          ) : (
            <Link
              to="/login"
              className="text-white mt-2 hover:text-white cursor-pointer bg-black rounded-full focus:ring-1 focus:outline-none
                       focus:ring-white dark:focus:ring-white font-semibold duration-100 transition-all ease-in-out text-sm md:px-5 px-3
                       md:py-2.5 py-1.5 text-center me-2 mb-2"
            >
              Login
            </Link>
          )}
        </div>

        <button
          onClick={toggleMenu}
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-white rounded-lg md:hidden hover:bg-transparent focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-black dark:hover:bg-transparent dark:focus:ring-black mt-1"
          aria-controls="navbar-menu"
          aria-expanded={isMenuOpen}
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className={`w-5 h-5 transition-transform duration-200 ${
              isMenuOpen ? "rotate-90" : ""
            }`}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        <AnimatePresence>
          <motion.div
            className={`
              ${isMenuOpen ? "block" : "hidden"}
              items-center justify-between w-full md:flex md:w-auto md:order-1
              transition-all duration-300 ease-in-out
            `}
            style={{
              backdropFilter: isMenuOpen ? "blur(8px)" : "none",
              WebkitBackdropFilter: isMenuOpen ? "blur(8px)" : "none",
              transform: "perspective(1px) translateZ(0)",
              backfaceVisibility: "hidden"
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          
            transition={{ duration: 0.5, ease: "easeOut" }}

          >
            <ul className={`
              flex flex-col font-medium p-4 md:p-0 mt-4 gap-2 border border-white rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent dark:bg-transparent md:dark:bg-transparent dark:border-gray-300
            `}>
              <li>
                <Link
                  to="/"
                  onClick={closeToggle}
                  className={`
                    block py-2 px-3 md:p-0 text-black bg-transparent font-semibold md:dark:hover:text-gray-500 duration-100 transition-all ease-in-out rounded-sm md:bg-transparent md:text-white md:dark:text-black
                  `}
                  aria-current="page"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  onClick={closeToggle}
                  className={`
                    block py-2 px-3 md:p-0 text-black bg-transparent rounded-sm hover:bg-transparent md:hover:bg-transparent md:hover:text-gray-800 md:dark:hover:text-gray-500 duration-100 transition-all ease-in-out font-semibold dark:text-black dark:hover:bg-transparent dark:hover:text-black md:dark:hover:bg-transparent dark:border-white
                  `}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/courses"
                  onClick={closeToggle}
                  className={`
                    block py-2 px-3 md:p-0 text-black bg-transparent rounded-sm hover:bg-transparent md:hover:bg-transparent md:hover:text-gray-800 md:dark:hover:text-gray-500 duration-100 transition-all ease-in-out font-semibold dark:text-black dark:hover:bg-transparent dark:hover:text-black md:dark:hover:bg-transparent dark:border-white
                  `}
                >
                  Courses
                </Link>
              </li>
              <li>
                <Link
                  to="/account"
                  onClick={closeToggle}
                  className={`
                    block py-2 px-3 md:p-0 text-black bg-transparent rounded-sm hover:bg-transparent md:hover:bg-transparent md:hover:text-gray-800 md:dark:hover:text-gray-500 duration-100 transition-all ease-in-out font-semibold dark:text-black dark:hover:bg-transparent dark:hover:text-black md:dark:hover:bg-transparent dark:border-white
                  `}
                >
                  Account
                </Link>
              </li>
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;