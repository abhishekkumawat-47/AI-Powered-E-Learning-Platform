import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { createContext } from "react";
import { server } from "../main";
import toast from "react-hot-toast";

const CourseContext = createContext();

export const CourseContextProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [course, setCourse] = useState([]);
  const [mycourses, setMyCourse] = useState([]);
  const [loading, setLoading] = useState(true);

  
  async function fetchCourses() {
    try {
      const { data } = await axios.get(`${server}/user/course/all`);

      setCourses(data);
    } catch (error) {
      console.error(error);
    }
  }

  async function fetchCourse(id) {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("Authentication required");
      }

      const { data } = await axios.get(`${server}/user/course/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        validateStatus: (status) => status < 500,
      });

      // Directly use the response data
      if (!data || typeof data !== "object") {
        throw new Error("Invalid response format");
      }

      setCourse(data); // Use data directly instead of data.course

      return data; // Return the course data
    } catch (error) {
      console.error("Error fetching course:", error);
      toast.error(error.message);
      throw error;
    } finally {
      setLoading(false);
    }
  }

  async function fetchMyCourse() {
    try {
      const { data } = await axios.get(`${server}/user/mycourses`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      
      setMyCourse(data.courses);
    } catch (error) {
      console.log("Error fetching user", error);
    }
  }


  useEffect(() => {
    fetchCourses();
    fetchMyCourse();
  }, []);

  return (
    <CourseContext.Provider
      value={{ courses, fetchCourses, fetchCourse, course ,fetchMyCourse , mycourses}}
    >
      {children}
    </CourseContext.Provider>
  );
};

export const CourseData = () => useContext(CourseContext);
