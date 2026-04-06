import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

function Dashboard() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
 const VITE_SOME_KEY=import.meta.env.VITE_SOME_KEY;
  const [users, setUsers] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [blogCount, setBlogCount] = useState(0);
  const [draftCount, setDraftCount] = useState(0);
const [commentCount, setCommentCount] = useState(0);
  /* FETCH USERS */
  useEffect(() => {
    axios
      .get(`${VITE_SOME_KEY}/users`)
      .then((result) => setUsers(result.data))
      .catch((err) => console.log(err));
  }, []);

  /* FETCH BLOGS */
  const fetchBlogs = async () => {
    try {
      const res = await axios.get(`${VITE_SOME_KEY}/api/posts`);
      setBlogs(res.data);

      const published = res.data.filter((b) => b.status === "published").length;
      const drafts = res.data.filter((b) => b.status === "draft").length;

      setBlogCount(published);
      setDraftCount(drafts);
     let totalComments = 0;
    res.data.forEach((post) => {
      totalComments += post.comments?.length || 0;
    });

    setCommentCount(totalComments);

  } catch (err) {
    console.log(err);
  }
};
  useEffect(() => {
    fetchBlogs();
  }, []);

  /* DELETE BLOG */
  const deleteBlog = async (id) => {
    if (!token) {
      alert("You are not logged in!");
      return;
    }
    try {
      await axios.delete(`${VITE_SOME_KEY}/api/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Post deleted successfully!");
      fetchBlogs();
    } catch (err) {
      if (err.response?.status === 403) {
        alert("❌ Only admin can delete this post");
      } else if (err.response?.status === 404) {
        alert("Post not found");
      } else {
        console.error("DELETE ERROR:", err);
        alert("Something went wrong. Check console.");
      }
    }
  };

  return (
    <div className="p-6 space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white ml-10">Dashboard</h1>
        <p className="text-gray-500 ml-10">Overview of your blog activity</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          className="ml-10 bg-white dark:bg-gray-900 rounded-2xl shadow p-6 flex items-center gap-4"
          whileHover={{ scale: 1.03 }}
        >
          <img
            src="https://img.icons8.com/wired/64/google-blog-search.png"
            alt="blogs"
            className="w-12 h-12"
          />
          <div>
            <p className="text-2xl font-bold">{blogCount}</p>
            <p className="text-gray-500">Published Blogs</p>
          </div>
        </motion.div>

        <motion.div
          className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 flex items-center gap-4"
          whileHover={{ scale: 1.03 }}
        >
          <img
            src="https://img.icons8.com/parakeet-line/48/messaging-.png"
            alt="comments"
            className="w-12 h-12"
          />
          <div>
            <p className="text-2xl font-bold">{commentCount}</p>
            <p className="text-gray-500">Comments</p>
          </div>
        </motion.div>

        <motion.div
          className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 flex items-center gap-4"
          whileHover={{ scale: 1.03 }}
        >
          <img
            src="https://img.icons8.com/ios/50/document--v1.png"
            alt="drafts"
            className="w-12 h-12"
          />
          <div>
            <p className="text-2xl font-bold">{draftCount}</p>
            <p className="text-gray-500">Drafts</p>
          </div>
        </motion.div>
      </div>

      {/* Latest Blogs */}
      <div>
        <h2 className="ml-10 text-2xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
          <img
            src="https://img.icons8.com/ios-glyphs/60/sort-by-start-date.png"
            alt="latest"
            className="w-6 h-6"
          />
          Latest Blogs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ml-10">
          {blogs
            .filter((blog) => blog.status === "published")
            .map((blog) => (
              <motion.div
                key={blog._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.03 }}
                className="bg-white dark:bg-gray-900 rounded-2xl shadow p-4 flex flex-col gap-2"
              >
                <img
                  src={`${VITE_SOME_KEY}/uploads/${blog.image}`}
                  alt="blog"
                  className="w-full h-40 object-cover rounded-lg"
                />
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white">{blog.title}</h3>
                <p className="text-gray-500">{blog.subtitle}</p>
                <p
                  className="text-gray-700 dark:text-gray-300 line-clamp-3"
                  dangerouslySetInnerHTML={{ __html: blog.description }}
                />
                <span className="inline-block mt-2 px-2 py-1 text-sm rounded-full bg-purple-100 text-purple-600 capitalize">{blog.status}</span>
                <button
                  onClick={() => deleteBlog(blog._id)}
                  className="mt-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  Delete
                </button>
              </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;