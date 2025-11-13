import React from "react";
import { Link } from "react-router-dom";
import { AiFillHome, AiOutlineLogout } from "react-icons/ai";
import { FaBook, FaUserAlt } from "react-icons/fa";
import { UserData } from "../../context/UserContext";

const Sidebar = () => {
  const { user } = UserData();
  return (
    <div className="sidebar bg-gradient-to-t from-gray-950 to-pink-200 flex flex-col  item-center text-white pt-28 xl:w-64 lg:w-44 w-10 min-h-screen p-1 lg:px-3 transition-all duration-300">
      <ul className="space-y-2">
        <li>
          <Link to={"/admin/dashboard"} className="flex items-center p-2 hover:bg-gray-700 rounded-lg transition-colors duration-200">
            <div className="icon text-xl  flex justify-center lg:justify-start lg:mr-3 w-full lg:w-auto">
              <AiFillHome />
            </div>
            <span className="text-sm font-medium hidden lg:block">Home</span>
          </Link>
        </li>

        <li>
          <Link to={"/admin/course"} className="flex items-center p-2 hover:bg-gray-700 rounded-lg transition-colors duration-200">
            <div className="icon text-xl flex justify-center lg:justify-start lg:mr-3 w-full lg:w-auto">
              <FaBook />
            </div>
            <span className="text-sm font-medium hidden lg:block">Courses</span>
          </Link>
        </li>

        {user && user.mainrole === "superadmin" && (
          <li>
            <Link to={"/admin/users"} className="flex items-center p-2 hover:bg-gray-700 rounded-lg transition-colors duration-200">
              <div className="icon text-xl flex justify-center lg:justify-start lg:mr-3 w-full lg:w-auto">
                <FaUserAlt />
              </div>
              <span className="text-sm font-medium hidden lg:block">Users</span>
            </Link>
          </li>
        )}

        <li>
          <Link to={"/account"} className="flex items-center p-2 hover:bg-gray-700 rounded-lg transition-colors duration-200">
            <div className="icon text-xl flex justify-center lg:justify-start lg:mr-3 w-full lg:w-auto">
              <AiOutlineLogout />
            </div>
            <span className="text-sm font-medium hidden lg:block">Logout</span>
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;