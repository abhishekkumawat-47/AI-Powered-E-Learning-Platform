import React from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";

const PaymentSuccess = ({ user }) => {
  const params = useParams();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      {user && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white shadow-xl rounded-2xl p-8 text-center max-w-lg w-full"
        >
          <motion.h1 
            className="text-3xl font-bold text-green-500 mb-4"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Payment Successful!
          </motion.h1>
          
          <p className="text-gray-600 text-lg mb-4">
            Your course subscription has been activated.
          </p>
          
          <motion.div 
            className="bg-gray-100 p-4 rounded-lg mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-gray-800 font-medium">Reference No.:</p>
            <p className="text-green-500 font-bold text-xl">{params.id}</p>
          </motion.div>
          
          <Link
            to={`/${user._id}/dashboard`}
            className="block bg-gradient-to-r cursor-pointer from-green-400 to-blue-500 text-white py-3 px-6 rounded-lg text-lg font-semibold shadow-lg hover:shadow-xl transition transform hover:scale-105"
          >
            Go to Dashboard
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default PaymentSuccess;
