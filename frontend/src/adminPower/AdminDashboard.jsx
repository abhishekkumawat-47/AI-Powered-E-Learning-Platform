import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { server } from "../main";
import Layout from "./utils/Layout";

const AdminDashboard = ({ user }) => {
  const navigate = useNavigate();

  if (user && (user.role !== "superadmin" && user.role !== "admin") ) return navigate("/");

  const [stats, setStats] = useState([]);

  async function fetchStats() {
    try {
      const { data } = await axios.get(`${server}/user/stats`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });

      setStats(data.stats);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen ">
      <Layout>
        <div className="container mx-auto px-4 py-24">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-xl font-semibold text-gray-600 mb-2">Total Courses</p>
              <p className="text-4xl font-bold text-blue-600">{stats.totalCourses || 0}</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-xl font-semibold text-gray-600 mb-2">Total Lectures</p>
              <p className="text-4xl font-bold text-green-600">{stats.totalLectures || 0}</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-xl font-semibold text-gray-600 mb-2">Total Users</p>
              <p className="text-4xl font-bold text-purple-600">{stats.totalUsers || 0}</p>
            </div>
          </div>
        </div>
      </Layout>
    </div>
  );
};

export default AdminDashboard;
