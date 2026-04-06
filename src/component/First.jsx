import React from 'react'
import { useNavigate } from "react-router-dom"
import { useState, useEffect } from 'react';
import { HiArrowUpRight } from "react-icons/hi2";
import axios from "axios"; // ✅ add this
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { Highlighter } from "@/components/ui/highlighter"
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button"
import { HiOutlineDocumentText } from "react-icons/hi";
const CATEGORIES = ['All', 'Technology', 'Startup', 'Lifestyle', 'Finance'];

function First() {
const [user, setUser] = useState(null);
const [search, setSearch] = useState("");
const [activeTab, setActiveTab] = useState("All");
const [showPopup, setShowPopup] = useState(false);
 const VITE_SOME_KEY=import.meta.env.VITE_SOME_KEY;
const [showMenu, setShowMenu] = useState(false);
useEffect(() => {
  // ❌ If user is logged in → do nothing
  if (user) return;

  // ⏳ Show popup after 30 sec
  const timer = setTimeout(() => {
    setShowPopup(true);
  }, 30000);

  return () => clearTimeout(timer);
}, [user]);
useEffect(() => {
  const token = localStorage.getItem("token");

  if (token) {
    try {
      const decoded = JSON.parse(atob(token.split(".")[1]));
      console.log("DECODED USER:", decoded);
      setUser(decoded); // { id, role,firstname,lastname, email }
    } catch (err) {
      console.log("Invalid token");
    }
  }
}, []);
  const navigate = useNavigate()

  // ✅ MOVE HERE (inside component)
  const [blogs, setBlogs] = useState([]);
const [visibleCount, setVisibleCount] = useState(6);
  // ✅ MOVE HERE (inside component)
  useEffect(() => {
    axios.get(`${VITE_SOME_KEY}/api/posts/home`)
      .then(res => {
        const data = res.data;
        setBlogs(Array.isArray(data) ? data : Array.isArray(data?.posts) ? data.posts : []);
      })
      .catch(err => console.log(err));
  }, []);
const filteredPosts = blogs.filter((post) => {
  const matchCategory =
    activeTab === "All" || post.category === activeTab;

  const matchSearch = 
    post.title.toLowerCase().includes(search.toLowerCase()) ||
    post.subtitle?.toLowerCase().includes(search.toLowerCase());

  return matchCategory && matchSearch;
});
 
  return (
    <div className='h-screen'>
        <div className="max-w-7xl mx-auto p-4 flex justify-between mt-5">
      <div className="flex flex-row">
     <img width="50" height="" src="./text.png" alt=""/>
    <h1 className="font-serif text-4xl dark:text-white">AkBlog </h1>
      </div>
   <div className="flex flex-row gap-5 items-center">

  {!user ? (
    <>
      <h1 className="capitalize text-xl text-center font-bold h-10 p-1.5 ">
        <button onClick={()=>navigate("/login")} className='hover:cursor-pointer hover:underline'>
         Login
        </button>
      </h1>
     
      <h1 className=" text-xl ">
       <div onClick={()=>navigate("/data")} className="cursor-pointer">
  <InteractiveHoverButton>Sign up</InteractiveHoverButton>
</div>
      </h1> 
    </>
  ) : (
  
    <div className="relative flex flex-row gap-5">
      <div
  onClick={() => navigate("/show")}
  className="relative group flex items-center justify-center cursor-pointer"
>
  {/* ICON */}
  <HiOutlineDocumentText className="text-2xl text-gray-700 dark:text-gray-200 transition-transform duration-300 group-hover:-translate-y-1" />

  {/* UNDERLINE ANIMATION */}
  <span className="absolute -bottom-1 w-0 h-[2px] bg-gray-800 dark:bg-gray-200 transition-all duration-300 group-hover:w-full"></span>

  {/* TOOLTIP */}
  <div className="absolute top-10 text-xs px-2 py-1 rounded-md 
    bg-black text-white opacity-0 group-hover:opacity-100 
    transition duration-300 whitespace-nowrap">
    Blogs
  </div>
</div>
      <div
        onClick={() => setShowMenu(!showMenu)}
        className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white flex items-center justify-center cursor-pointer"
      >
        {user.email[0].toUpperCase()}
      </div>
      {/* Dropdown */}
      {showMenu && (
        <div className="absolute right-0 mt-10 w-80 bg-white dark:bg-gray-900 shadow-2xl rounded-xl p-4 z-50">
          
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white flex items-center justify-center">
              {user.email[0].toUpperCase()}
            </div>
            <div className='mt-5'>
              <h1 className="font-bold text-lg capitalize dark:text-white">{user.name}</h1>
              <h1 className="font-bold capitalize dark:text-white">{user.email}</h1>
              <p className="text-sm text-gray-500">{user.role}</p>
            </div>
          </div>

          <button
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("role");
              navigate("/login");
            }}
            className="text-red-500 mt-2 hover:underline"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  )}

  <p className='mt-2'><AnimatedThemeToggler /></p>
</div>

  </div>
     <div className='min-h-screen w-full max-w-7xl mx-auto px-4 mt-10'>
        <div className='w-fit h-10 border-2 mx-auto border-purple-600 flex  rounded-4xl justify-center mt-40'>
            <h1 className='text-center text-xl capitalize mt-1 ml-3'>new : ai features intigrades </h1><img className='ml-3' width="35" height="64" src="https://img.icons8.com/nolan/64/star.png" alt="star"/></div>
      <h1 className='text-8xl capitalize text-center mt-5 font-bold bg-gradient-to-r from-gray-700 to-purple-600 bg-clip-text text-transparent'> your own blogging <br/> platform. </h1>
     <p className='text-center mt-5' >
  <Highlighter action="underline" color="#FF9800">
  This is your space to think out loud, 
  </Highlighter>{" "}
  to share what matters, and to write without filters.{" "}
  <Highlighter action="highlight" color="#87CEFA">
   Whether it's one word or a thousand,<br/>
  </Highlighter>{" "}
  your story starts right here.
</p>
        <div className="flex justify-center mt-10">
      
      <div className="flex items-center border border-gray-300 rounded-lg p-2 w-[700px] bg-gray-100">
        
      <input
  type="text"
  placeholder="Search for blogs"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="flex-1 bg-transparent outline-none px-3 text-gray-600 dark:text-gray-300"
/>
         <button className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-md font-medium">
          Search
        </button>
         </div>
         </div>
           <div>
   <div className="max-w-7xl mx-auto p-5 mt-15">
      {/* --- Filter Buttons --- */}
      <div className="flex justify-center space-x-5 mb-10">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-6 py-2 rounded-full transition-all duration-200 ${
              activeTab === cat 
                ? ' bg-gradient-to-r from-purple-500 to-blue-500 text-white' 
                : 'text-gray-500 '
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* --- Blog Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
{filteredPosts.slice(0, visibleCount).map((post) => (
 <div
  key={post._id}
  onClick={() => navigate(`/blog/${post._id}`)}
  className="group cursor-pointer border-2 h-100 rounded-3xl"
>
    <div className="overflow-hidden rounded-xl mb-4">
      <img 
        src={`${VITE_SOME_KEY}/uploads/${post.image}`} 
        alt={post.title}
        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>

    
<div className="hover:underline text-xl cursor-pointer font-semibold text-black mb-2 ml-3">
  {post.category}
</div>

    <h3 className="mt-3 text-xl font-bold text-gray-500 leading-tight ml-3">
      {post.title}
    </h3>
    <h1 className='ml-3 flex flex-row mt-5'>Read Post<HiArrowUpRight/></h1>
  </div>
))}
<div className='mt-45 ml-10 hover:cursor-pointer'>
{user && (
 <div
  
    onClick={() => navigate("/show")}
    className="cursor-pointer"
  >

    <img
      width="40"
      src="https://img.icons8.com/ios-filled/50/plus.png"
      alt="add blog"
    />
  </div>
  
)}
     </div>
      </div>
      {visibleCount < filteredPosts.length && (
  <div className="flex justify-center mt-10">
    <button
      onClick={() => setVisibleCount(visibleCount + 6)}
      className=" bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-3 rounded-lg hover:cursor-pointer transition"
    >
      Load More
    </button>
  </div>
)}
    </div>
    
    </div>
    
        <div className=' text-center mt-60'>
           <h2 className="text-5xl font-bold  mb-3">
          Never Miss a Blog!
        </h2>
        <p className="text-gray-500 text-2xl">
          Subscribe to get the latest blog, new tech, and exclusive news.
        </p>
          <input
            type="email"
            placeholder="Enter your email id"
            className="w-full max-w-xl sm:flex-1 px-4 py-3 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 mt-15"
           ></input>
          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-r-lg hover:bg-purple-700 transition"
          >
            Subscribe
          </button>
          
       </div>
       <footer className=" text-gray-600 dark:text-gray-300 pt-70">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Logo + Description */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div> <img width="50" height="" src="./text.png" alt=""/></div>
            <h2 className="text-4xl font-bold text-black dark:text-white ">Akblog</h2>
          </div>
          <p className="text-xl leading-relaxed">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
            Rerum unde quaerat eveniet cumque accusamus atque qui error quo enim fugiat?
          </p>
        </div>

        {/* Quick Links */} 
        <div className='ml-20'>
          <h3 className="font-semibold text-black dark:text-white mb-4 text-2xl">Quick Links</h3>
          <ul className="space-y-2 text-xl">
            <li><a href="#" className="hover:text-purple-600">Home</a></li>
            <li><a href="#" className="hover:text-purple-600">Best Sellers</a></li>
            <li><a href="#" className="hover:text-purple-600">Offers & Deals</a></li>
            <li><a href="#" className="hover:text-purple-600">Contact Us</a></li>
            <li><a href="#" className="hover:text-purple-600">FAQs</a></li>
          </ul>
        </div>
        {/* Help */}
        <div className='ml-20'>
          <h3 className="font-semibold text-black dark:text-white mb-4 text-2xl">Need Help?</h3>
          <ul className="space-y-2 text-xl">
            <li><a href="#" className="hover:text-purple-600">Delivery Information</a></li>
            <li><a href="#" className="hover:text-purple-600">Return & Refund Policy</a></li>
            <li><a href="#" className="hover:text-purple-600">Payment Methods</a></li>
            <li><a href="#" className="hover:text-purple-600">Track your Order</a></li>
            <li><a href="#" className="hover:text-purple-600">Contact Us</a></li>
          </ul>
        </div>

        {/* Social */}
        <div className='ml-30'>
          <h3 className="font-semibold text-black dark:text-white mb-4 text-2xl">Follow Us</h3>
          <ul className="space-y-2 text-xl">
            <li><a href="#" className="hover:text-purple-600">Instagram</a></li>
            <li><a href="#" className="hover:text-purple-600">Twitter</a></li>
            <li><a href="#" className="hover:text-purple-600">Facebook</a></li>
            <li><a href="#" className="hover:text-purple-600">YouTube</a></li>
          </ul>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-gray-300 mt-10"></div>

      {/* Copyright */}
      <div className="text-center text-sm py-6">
        Copyright 2025 © QuickBlog GreatStock - All Right Reserved.
      </div>
    </footer>
        </div>
        {showPopup && (
  <div className="fixed inset-0 flex items-center justify-center z-50">
    
    {/* 🔥 Background Blur */}
    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

    {/* 🔥 Modal */}
    <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-[400px] p-6 animate-fadeIn scale-100">
      
      {/* ❌ Close Button */}
      <button
        onClick={() => setShowPopup(false)}
        className="absolute top-3 right-3 text-gray-400 text-xl"
      >
        ✕
      </button>

      {/* 🔥 Icon */}
      <div className="flex justify-center mb-4">
        <div className="w-14 h-14 bg-purple-100 text-purple-600 flex items-center justify-center rounded-full text-2xl">
          ✍️
        </div>
      </div>

      {/* 🔥 Title */}
      <h2 className="text-2xl font-bold text-center mb-2">
        Start Your Blogging Journey
      </h2>

      {/* 🔥 Description */}
      <p className="text-gray-500 text-center mb-6">
        Share your thoughts, ideas, and stories with the world.  
        Join now and create your first blog!
      </p>

      {/* 🔥 Buttons */}
      <div className="flex flex-col gap-3">
        
        <button
          onClick={() => navigate("/data")}
          className="w-full py-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold hover:opacity-90 transition"
        >
          Create Account
        </button>

        <button
          onClick={() => navigate("/login")}
          className="w-full py-2 rounded-lg border text-gray-700 hover:bg-gray-100 transition"
        >
          Already have an account? Login
        </button>

      </div>

    </div>
  </div>
)}  
      </div>
  )
}

export default First