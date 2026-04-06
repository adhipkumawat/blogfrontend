import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";

function Comments() {
  const [comments, setComments] = useState([]);
  const VITE_SOME_KEY = import.meta.env.VITE_SOME_KEY;
const token = localStorage.getItem("token");
const user = token ? JSON.parse(atob(token.split(".")[1])) : null;
  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    const res = await axios.get(`${VITE_SOME_KEY}/api/all-comments`);
    setComments(res.data);
  };
const handleDelete = async (postId, commentId) => {
  try {
    await axios.delete(`${VITE_SOME_KEY}/api/delete-comment`, {
      data: { postId, commentId },
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    fetchComments(); // refresh
  } catch (err) {
    console.log(err);
    alert("Only admin can delete");
  }
};
  return (
    <div>
      <div className="flex flex-row gap-10 ml-22 mt-15">
        <h1 className="text-2xl">Comments</h1>
        <Button variant="outline" className="ml-130">Approved</Button>
        <Button variant="outline">Not Approved</Button>
      </div>

      <div className="h-100 border-2 ml-10 rounded-2xl mt-5 p-5 overflow-y-auto">
      {comments.map((c, i) => (
  <div key={i} className="border-b py-3 flex justify-between">
    
    <div>
      <p className="font-semibold">{c.user}</p>
      <p className="text-gray-700">{c.text}</p>
      <p className="text-sm text-gray-500">
        Blog: {c.blogTitle}
      </p>
    </div>

    {/* ✅ ONLY ADMIN CAN SEE */}
    {user?.role === "admin" && (
      <button
        onClick={() => handleDelete(c.postId, c.commentId)}
        className="text-red-500 hover:text-red-600 font-semibold"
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

export default Comments;