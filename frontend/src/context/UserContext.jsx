import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { server } from "../main";
import toast, { Toaster } from "react-hot-toast";
const UserContext = createContext();

export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState([]);
  const [isAuth, setIsAuth] = useState(false);
  const [BtnLoading, setBtnLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  async function loginUser(email, password, navigate) {
    setBtnLoading(true);
    try {
      const { data } = await axios.post(`${server}/user/login`, {
        email,
        password,
      });
      if (data.token === undefined || data.token === null) {
        toast.error("First Register");
        navigate("/register");
      } else {
        toast.success(data.message);
        localStorage.setItem("token", data.token);
        setUser(data.user);
        setIsAuth(true);
        setBtnLoading(false);
        await fetchUser();
        navigate("/");
        window.location.reload();
      }
    } catch (error) {
      setIsAuth(false);
      setBtnLoading(false);
      toast.error(error.response.data.message);
      console.error(error);
    }
  }

  async function logoutHandler(navigate) {
    try {
      await axios.post(`${server}/user/logout`);

      // ✅ Remove token from LocalStorage (if stored)
      localStorage.removeItem("token");

      // ✅ Ensure token is removed from Axios headers
      axios.defaults.headers.common["Authorization"] = "";
      await fetchUser();
      setUser([]);
      setIsAuth(false);
      toast.success("Logged Out Successfully");

      navigate("/login");
    } catch (error) {
      console.error("Logout Failed:", error.response?.data || error.message);
    }
  }

  async function registerUser(name, age, contact, email, password, navigate) {
    setBtnLoading(true);
    try {
      const { data } = await axios.post(`${server}/user/register`, {
        name,
        email,
        password,
        contact: Number(contact),
        age: Number(age),
      });

      localStorage.setItem("token", data.token);
      toast.success(data.message);
      setBtnLoading(false);
      navigate("/login");
    } catch (error) {
      setBtnLoading(false);
      toast.error(error.response?.data?.message || "Registration failed");
    }
  }

  async function fetchUser() {
    try {
      setLoading(true);
      setIsAuth(false);

      // Clear existing user data
      setUser([]);

      const token = localStorage.getItem("token");
      if (!token) {
        console.warn("No token found in localStorage");
        setUser([]);
        setIsAuth(false);
        setLoading(false);
        return;
      }

      //console.log('Token:', token);

      const { data } = await axios.get(`${server}/user/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!data || !data.user) {
        console.warn("Invalid user data received");
        setIsAuth(false);
        setUser([]);
        setLoading(false);
        return;
      }

      setIsAuth(true);
      setUser(data.user);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching user:", error);
      setIsAuth(false);
      setUser([]);
      setLoading(false);

      if (error.response) {
        console.error(error.response.data?.message || "Failed to fetch user");
      } else {
        toast.error("Network error occurred");
      }
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        setIsAuth,
        isAuth,
        loginUser,
        BtnLoading,
        loading,
        registerUser,
        logoutHandler,
        fetchUser,
      }}
    >
      {children}
      <Toaster />
    </UserContext.Provider>
  );
};

export const UserData = () => useContext(UserContext);
