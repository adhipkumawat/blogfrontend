import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [comment, setComment] = useState("");
  const VITE_SOME_KEY = import.meta.env.VITE_SOME_KEY;
  const token = localStorage.getItem("token");
  const user = token ? JSON.parse(atob(token.split(".")[1])) : null;

  useEffect(() => {
    axios
      .get(`${VITE_SOME_KEY}/api/posts/${id}`)
      .then((res) => setBlog(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  const handleDeleteComment = async (commentId) => {
    try {
      await axios.delete(
        `${VITE_SOME_KEY}/api/posts/${id}/comment/${commentId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const res = await axios.get(`${VITE_SOME_KEY}/api/posts/${id}`);
      setBlog(res.data);
    } catch (err) {
      console.log(err);
      alert("Only admin can delete");
    }
  };

  const handleComment = async () => {
    if (!token) {
      alert("Login first");
      return;
    }

    const decoded = JSON.parse(atob(token.split(".")[1]));
    await axios.post(`${VITE_SOME_KEY}/api/posts/${id}/comment`, {
      text: comment,
      user: decoded.email,
    });

    setComment("");
    const res = await axios.get(`${VITE_SOME_KEY}/api/posts/${id}`);
    setBlog(res.data);
  };

  if (!blog)
    return (
      <h1 className="text-center mt-20 text-3xl font-semibold">Loading...</h1>
    );

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Blog Card */}
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <img
          src={`${VITE_SOME_KEY}/uploads/${blog.image}`}
          alt={blog.title}
          className="w-full h-80 object-cover rounded-t-xl"
        />
        <div className="p-6">
          <h1 className="text-4xl font-bold mb-4">{blog.title}</h1>
          <div
            className="text-gray-700 text-lg space-y-4 break-words"
            dangerouslySetInnerHTML={{ __html: blog.description }}
          />
        </div>
      </div>

      {/* Comments Section */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Comments</h2>

        {/* Add Comment */}
        <div className="flex gap-3 mb-6">
          <input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your comment..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            onClick={handleComment}
            className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg transition"
          >
            Post
          </button>
        </div>

        {/* Comment List */}
        <div className="space-y-4">
          {blog.comments?.map((c, i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-lg p-4 flex justify-between items-start hover:shadow-md transition"
            >
              <div>
                <p className="font-semibold">{c.user}</p>
                <p className="text-gray-700">{c.text}</p>
              </div>

              {user?.role === "admin" && (
                <button
                  onClick={() => handleDeleteComment(c._id)}
                  className="text-red-500 hover:text-red-600 font-semibold transition"
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BlogDetails;