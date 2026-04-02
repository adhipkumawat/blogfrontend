import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function BlogDetails() {
  const { id } = useParams(); // 👈 get blog id
  const [blog, setBlog] = useState(null);
 const [comment, setComment] = useState("");
 const VITE_SOME_KEY=import.meta.env.VITE_SOME_KEY;
 const token = localStorage.getItem("token");

const user = token
  ? JSON.parse(atob(token.split(".")[1]))
  : null;
  useEffect(() => {
    axios.get(`${VITE_SOME_KEY}/api/posts/${id}`)
      .then(res => setBlog(res.data))
      .catch(err => console.log(err));
  }, [id]);
  const handleDeleteComment = async (commentId) => {
  

  try {
    await axios.delete(
      `${VITE_SOME_KEY}/api/posts/${id}/comment/${commentId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    // refresh blog
    const res = await axios.get(`${VITE_SOME_KEY}/api/posts/${id}`);
    setBlog(res.data);

  } catch (err) {
    console.log(err);
    alert("Only admin can delete");
  }
};
  const handleComment = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Login first");
      return;
    }

    const decoded = JSON.parse(atob(token.split(".")[1]));

    await axios.post(
      `${VITE_SOME_KEY}/api/posts/${id}/comment`,
      {
        text: comment,
        user: decoded.email
      }
    );

    setComment("");

    // refresh blog
    const res = await axios.get(`${VITE_SOME_KEY}/api/posts/${id}`);
    setBlog(res.data);
  };
  if (!blog) return <h1 className="text-center mt-20">Loading...</h1>;

  return (
    <div className="p-10">
      <h1 className="text-5xl text-center font-bold mt-10">{blog.title}</h1>

      <img
        src={`${VITE_SOME_KEY}/uploads/${blog.image}`}
        className="w-full h-250 object-cover mt-10"
      />

      <div
        className="mt-5 text-2xl  "
        dangerouslySetInnerHTML={{ __html: blog.description }}
      />

      {/* ✅ COMMENT SECTION */}
      <div className="mt-10">
        <h2 className="text-2xl font-bold">Comments</h2>

        {/* Add comment */}
        <div className="flex gap-2 mt-3">
          <input
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a comment..."
            className="border p-2 w-full"
          />
          <button
            onClick={handleComment}
            className="bg-purple-500 text-white px-4"
          >
            Post
          </button>
        </div>
{blog.comments?.map((c, i) => (
  <div key={i} className="border p-2 mt-3 rounded flex justify-between">
    
    <div>
      <p className="font-bold">{c.user}</p>
      <p>{c.text}</p>
    </div>

    {/* ✅ SHOW DELETE ONLY FOR ADMIN */}
    {user?.role === "admin" && (
      <button
        onClick={() => handleDeleteComment(c._id)}
        className="text-red-500"
      >
        Delete
      </button>
    )}

  </div>
))}
       
      </div>
    </div>
  );
}

export default BlogDetails;