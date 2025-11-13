import React, { useEffect, useState } from "react";
import {  useNavigate, useParams } from "react-router-dom";
import { CourseData } from "../context/CourseContext";
import { server } from "../main";
import { motion } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";
import { UserData } from "../context/UserContext";
import Loading from "../components/Loading";

const CourseDescription = ({ user }) => {
  const params = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const { fetchUser } = UserData();

  const { fetchCourse, course, fetchCourses , fetchMyCourse } = CourseData();

  useEffect(() => {
    fetchCourse(params.id);
  }, []);

  // Destructure the course data safely
  const courseData = course?.course || {};
  const { image, title, description, createdBy, price, duration } = courseData;

const CourseStudy = async ()=>{
  // Check if user is logged in
  if (!user) {
    toast.error('Please login to study this course');
    navigate('/login');
    return;
  }

  navigate(`/course/study/${params.id}`)
}

const checkoutHandler = async () => {
  const token = localStorage.getItem("token");
  setLoading(true);

  try {
    // Create order
    const response = await axios.post(
      `${server}/user/course/checkout/${params.id}`,
      {},
      {
        headers: {
          token,
        },
      }
    );

    const { order } = response.data;

    // Load Razorpay script
    const loadScript = async (src) => {
      return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });
    };

    // Wait for script to load
    const scriptLoaded = await loadScript('https://checkout.razorpay.com/v1/checkout.js');

    if (!scriptLoaded) {
      toast.error('Razorpay SDK failed to load');
      setLoading(false);
      return;
    }

    // Configure payment options
    const options = {
      key: "rzp_test_pMcyJ15OAJEQsk",
      amount: price * 100, // Convert price to paise (multiply by 100)
      currency: "INR",
      name: "Web Academy",
      description: "Learning is the key of success.",
      order_id: order.id,
      handler: async function (response) {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = response;
        
        try {
          const verificationResponse = await axios.post(
            `${server}/user/verification/${params.id}`,
            {
              razorpay_order_id,
              razorpay_payment_id,
              razorpay_signature,
            },
            {
              headers: {
                token,
              },
            }
          );

          await fetchUser();
          await fetchCourses();
          await fetchMyCourse();
          
          toast.success(verificationResponse.data.message);
          setLoading(false);
          navigate(`/payment-success/${razorpay_payment_id}`);
          window.location.reload();
        } catch (error) {
          toast.error(error.response?.data?.message || 'Payment verification failed');
        }
      },
      theme: {
        color: "#0e841a",
      },
    };

    // Initialize Razorpay
    const rzp1 = new window.Razorpay(options);
    rzp1.open();

  } catch (error) {
    console.error('Checkout Error:', error);
    toast.error(error.response?.data?.message || 'Failed to initialize payment');
    setLoading(false);
  }
};

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <div
          className="min-h-screen flex items-center 
      justify-center bg-gradient-to-r from-slate-500 
      via-slate-400 to-slate-600 py-28 px-4"
        >
          {courseData ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-4xl bg-white shadow-2xl 
      rounded-2xl overflow-hidden"
            >
              <motion.img
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="w-full h-64 object-cover 
      rounded-t-2xl"
                src={`${server}/${image}`}
                alt={title}
                loading="lazy"
              />
              <div className="p-6">
                <h1
                  className="md:text-4xl text-3xl uppercase 
      font-extrabold text-gray-800 mb-3 text-center"
                >
                  {title}
                </h1>
                <p className="text-gray-600 mb-4 md:text-xl text-lg">
                  <span className="font-semibold">Description:</span>{" "}
                  {description}
                </p>
                <div
                  className="grid md:grid-cols-2 gap-4 md:text-lg text-md 
      mb-3"
                >
                  <p className="text-gray-700">
                    <span className="font-semibold">Duration:</span> {duration}{" "}
                    weeks
                  </p>
                  <p className="text-gray-700 md:text-2xl text-lg">
                    <span className="font-semibold">Price:</span> ₹{price}
                  </p>
                  <p className="text-gray-700 col-span-2">
                    <span className="font-semibold">Instructor:</span>{" "}
                    {createdBy}
                  </p>
                </div>

                {user && user.subscription.includes(courseData._id) || (user.role === "admin" || user.role === "superadmin") ? (
                  <div className="mt-6 text-center">
                    
                    <motion.button
                    onClick={CourseStudy}
                      whileHover={{ scale: 1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-gradient-to-r 
      from-green-400 to-blue-500 text-white 
      md:py-3 md:px-6 py-2 px-4 rounded-lg md:text-xl text-lg font-bold 
                shadow-lg hover:shadow-xl transition"
                    >
                      Start Learing
                    </motion.button>
                  </div>
                ) : ( 
                  <div className="mt-6 text-center">
                    <motion.button
                    onClick={checkoutHandler}
                      whileHover={{ scale: 1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-gradient-to-r 
      from-green-400 to-blue-500 text-white 
      md:py-3 md:px-6 py-2 px-4 rounded-lg md:text-xl text-lg font-bold 
                shadow-lg hover:shadow-xl transition"
                    >
                      Buy Now
                    </motion.button>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <h1
              className="md:text-xl text-lg font-semibold 
      text-white"
            >
              Loading...
            </h1>
          )}
        </div>
      )}
    </>
  );
};

export default CourseDescription;
