import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function ViewProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
 const VITE_SOME_KEY=import.meta.env.VITE_SOME_KEY;
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      try {
        const decoded = JSON.parse(atob(token.split(".")[1]));
        setUser(decoded);
      } catch (err) {
        console.log("Invalid token");
      }
    }
  }, []);

  if (!user) return null;

 return (
  <div className="p-6">

    {/* 🔥 Header */}
    <div className="mb-6 ml-10">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
        My Profile
      </h1>
      <p className="text-gray-500">Manage your personal information</p>
    </div>

    {/* 🔥 Profile Card */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white ml-10 dark:bg-gray-900 rounded-2xl shadow-xl p-6 flex flex-col md:flex-row items-center gap-6"
    >

      {/* Avatar */}
      <div className="relative">
        <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-3xl text-white font-bold">
       <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white">

  {user?.avatar ? (
    <img
      src={`${VITE_SOME_KEY}/uploads/${user.avatar}?t=${Date.now()}`}
      alt="avatar"
      className="w-full h-full object-cover"
    />
  ) : (
    user?.email?.[0]?.toUpperCase()
  )}

</div>
        </div>

        {/* Online Dot */}
        <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
      </div>

      {/* Info */}
      <div className="flex-1 text-center md:text-left">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-white capitalize">
          {user?.name || "User"}
        </h2>
        <p className="text-gray-500">{user?.email}</p>

        <span className="inline-block mt-2 px-3 py-1 text-sm rounded-full bg-purple-100 text-purple-600 capitalize">
          {user?.role}
        </span>
      </div>

      {/* Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate("/Editprofile")}
        className="px-5 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg"
      >
        Edit Profile
      </motion.button>
    </motion.div>

    {/* 🔥 DETAILS GRID */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 ml-10"
    >

      <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow">
        <p className="text-gray-500 text-sm">Full Name</p>
        <p className="text-lg font-semibold text-gray-800 dark:text-white">
          {user?.name || "User"}
        </p>
      </div>

      <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow">
        <p className="text-gray-500 text-sm">Email</p>
        <p className="text-lg font-semibold text-gray-800 dark:text-white">
          {user?.email}
        </p>
      </div>

      <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow">
        <p className="text-gray-500 text-sm">Role</p>
        <p className="text-lg font-semibold text-gray-800 dark:text-white capitalize">
          {user?.role}
        </p>
      </div>

      <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow">
        <p className="text-gray-500 text-sm">User ID</p>
        <p className="text-lg font-semibold text-gray-800 dark:text-white">
          {user?.id?.slice(0, 10)}...
        </p>
      </div>

    </motion.div>

  </div>
);
}
export default ViewProfile;