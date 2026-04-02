import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function EditProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({ name: "", email: "" });
  const [loading, setLoading] = useState(false);
const [image, setImage] = useState(null);
 const VITE_SOME_KEY=import.meta.env.VITE_SOME_KEY;
const [preview, setPreview] = useState(null);
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = JSON.parse(atob(token.split(".")[1]));
        setUser(decoded);
        setForm({ name: decoded.name || "", email: decoded.email || "" });
      } catch {
        console.log("Invalid token");
      }
    }
  }, []);

  if (!user) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    setImage(file);
    setPreview(URL.createObjectURL(file));
  }
};
 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("email", form.email);

    if (image) {
      formData.append("avatar", image); // 👈 backend field name
    }

    await fetch("${VITE_SOME_KEY}/api/users/update", {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    alert("Profile updated successfully!");
  } catch (err) {
    alert("Update failed ❌");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 ml-10">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Edit Profile</h1>
        <p className="text-gray-500">Update your personal information</p>
      </div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl ml-10 p-6 flex flex-col md:flex-row items-center gap-6"
      >
       {/* Avatar */}
<div className="relative flex flex-col items-center">

  <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-3xl text-white font-bold">
    
    {preview ? (
      <img src={preview} alt="avatar" className="w-full h-full object-cover" />
    ) : (
      form.email ? form.email[0].toUpperCase() : "U"
    )}

  </div>

  {/* Online Dot */}
  <div className="absolute bottom-10 right-2 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>

  {/* Upload Button */}
  <label className="mt-3 cursor-pointer text-sm text-purple-600 hover:underline">
    Upload Photo
    <input
      type="file"
      accept="image/*"
      onChange={handleImageChange}
      className="hidden"
    />
  </label>

</div>
        

        {/* Form Inputs */}
        <div className="flex-1 text-center md:text-left space-y-3 w-full">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-purple-500"
            placeholder="Full Name"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
            placeholder="Email"
          />
        </div>

        {/* Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
          disabled={loading}
          className="px-5 py-2  bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg"
        >
          {loading ? "Saving..." : "Save"}
        </motion.button>
      </motion.div>

      {/* DETAILS GRID */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 ml-10"
      >
        <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Full Name</p>
          <p className="text-lg font-semibold text-gray-800 dark:text-white capitalize">{form.name}</p>
        </div>

        <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Email</p>
          <p className="text-lg font-semibold text-gray-800 dark:text-white">{form.email}</p>
        </div>

        <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">Role</p>
          <p className="text-lg font-semibold text-gray-800 dark:text-white capitalize">{user.role}</p>
        </div>

        <div className="bg-white dark:bg-gray-900 p-5 rounded-xl shadow">
          <p className="text-gray-500 text-sm">User ID</p>
          <p className="text-lg font-semibold text-gray-800 dark:text-white">{user.id?.slice(0, 10)}...</p>
        </div>
      </motion.div>
    </div>
  );
}

export default EditProfile;