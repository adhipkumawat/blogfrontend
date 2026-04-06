import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

function Bloglist() {
  const VITE_SOME_KEY = import.meta.env.VITE_SOME_KEY;
  const [blogs, setBlogs] = useState([]);

  const fetchBlogs = async () => {
    try {
      const res = await axios.get(`${VITE_SOME_KEY}/api/posts/user`);
      setBlogs(res.data);
    } catch (err) {
      toast.error("Failed to fetch blogs ❌");
    }
  };

  const deleteBlog = async (id) => {
    try {
      await axios.delete(`${VITE_SOME_KEY}/api/posts/${id}`);
      setBlogs(blogs.filter((blog) => blog._id !== id));
      toast.success("Blog deleted 🗑️");
    } catch (err) {
      toast.error("Delete failed ❌");
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">All Blogs</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog, index) => (
          <div
            key={blog._id}
            className="border rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
          >
            <img
              src={`${VITE_SOME_KEY}/uploads/${blog.image}`}
              alt={blog.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-1">{blog.title}</h2>
              <h3 className="text-sm text-gray-500 mb-2">{blog.subtitle}</h3>
              <p
                className="text-gray-700 text-sm mb-3 line-clamp-3"
                dangerouslySetInnerHTML={{ __html: blog.description }}
              ></p>
              <div className="flex items-center justify-between">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    blog.status === "published"
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {blog.status}
                </span>
                <button
                  onClick={() => deleteBlog(blog._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors text-sm"
                >
                  Unpublish
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Bloglist;