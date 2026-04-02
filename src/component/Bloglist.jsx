import React, { useEffect, useState } from "react";
import axios from "axios";
function Bloglist() {
  const VITE_SOME_KEY=import.meta.env.VITE_SOME_KEY;
  const [blogs, setBlogs] = useState([]);

  const fetchBlogs = async () => {
  const res = await axios.get(`${VITE_SOME_KEY}/api/posts/user`);
  setBlogs(res.data);
};

  const deleteBlog = async (id) => {
  try {
    await axios.delete(`${VITE_SOME_KEY}/api/posts/${id}`);

    // update UI instantly
    setBlogs(blogs.filter(blog => blog._id !== id));
   toast.success("Blog deleted 🗑️");
  } catch (err) {
    toast.error("Delete failed ❌");
  }
};

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div>
      <h1 className='text-2xl mt-20 ml-20'>All Blogs</h1>
      <div className="w-300 mt-5 ml-20">
      <div>
        <table className="w-300 ">
           <thead className=" h-15 border-2" >
            <tr>
              <th>#</th>
              <th>image</th>
              <th>BLOG TITLE</th>
              <th>SUBTITLE </th>
              <th>DESCRIPITION</th>
              <th>STATUS</th>
              <th>ACTION</th>
             
            </tr>
          </thead>
           <tbody className="">
            
        {blogs.map((blog, index) => (
           <tr key={index} className="h-15 border-2">
              <td className='py-5  px-10 text-center'>{index +1}</td>
               <td className='py-5 px-10 text-center'>
  <img
    src={`${VITE_SOME_KEY}/uploads/${blog.image}`}
    alt="blog"
    className="w-20 h-14 object-cover rounded"
  />
</td>
              <td className='py-5  px-10 text-center'>{blog.title}</td>
              <td className='py-5  px-10 text-center'>{blog.subtitle}</td>
                <td className="py-5 px-10 text-center"
              dangerouslySetInnerHTML={{ __html: blog.description }}
            />
              <td className='py-5  px-10 text-center'>{blog.status}</td>
          <td className='py-5 px-10 text-center'>
  <button
    onClick={() => deleteBlog(blog._id)}
    className="border-2 px-3 py-1 hover:cursor-pointer"
  >
    unpublish
  </button>
</td>
            </tr>
            ))}
          </tbody>
          
        </table>
          </div>
      </div>
    </div>
  );
}

export default Bloglist;