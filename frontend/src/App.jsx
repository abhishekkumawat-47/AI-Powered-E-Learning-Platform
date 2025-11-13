import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Register from "./components/Register";
import Login from "./components/Login";
import Account from "./pages/Account";
import { UserData } from "./context/UserContext";
import Loading from "./components/Loading";
import Courses from "./pages/Courses";
import CourseDescription from "./pages/CourseDescription";
import PaymentSuccess from "./pages/PaymentSuccess";
import CourseStudy from "./pages/CourseStudy";
import Dashboard from "./pages/Dashboard";
import Lecture from "./pages/Lecture";
import AdminDashbord from "./adminPower/AdminDashboard";
import AdminCourse from "./adminPower/AdminCourse";
import AdminUsers from "./adminPower/AdminUsers";
import DoubtChat from "./components/DoubtAi";

const App = () => {
  const { isAuth, user, loading } = UserData();
  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <BrowserRouter>
          <Navbar isAuth={isAuth} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route
              path="/register"
              element={isAuth ? <Home /> : <Register />}
            />
            <Route path="/login" element={isAuth ? <Home /> : <Login />} />
            <Route
              path="/account"
              element={isAuth ? <Account user={user} /> : <Login />}
            />
            <Route
              path={`/course/:id`}
              element={isAuth ? <CourseDescription user={user} /> : <Login />}
            />
            <Route
              path={`/course/study/:id`}
              element={isAuth ? <CourseStudy user={user} /> : <Login />}
            />
            <Route
              path={`/lectures/:id`}
              element={isAuth ? <Lecture user={user} /> : <Login />}
            />
            <Route
              path="/:id/dashboard"
              element={isAuth ? <Dashboard user={user} /> : <Login />}
            />
            <Route
              path="/payment-success/:id"
              element={isAuth ? <PaymentSuccess user={user} /> : <Login />}
            />

            <Route
              path="/admin/dashboard"
              element={isAuth ? <AdminDashbord user={user} /> : <Login />}
            />
            <Route
              path="/admin/course"
              element={isAuth ? <AdminCourse user={user} /> : <Login />}
            />
            <Route
              path="/admin/users"
              element={isAuth ? <AdminUsers user={user} /> : <Login />}
            />
            <Route
              element={isAuth ? <DoubtChat /> : <Login />}
            />

            <Route path="/loading" element={<Loading />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      )}
    </>
  );
};

export default App;
