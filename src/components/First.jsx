import React from 'react'
import { useNavigate } from "react-router-dom"
import { useState } from 'react';
const CATEGORIES = ['All', 'Technology', 'Startup', 'Lifestyle', 'Finance'];
const BLOG_POSTS = [
  { id: 1, title: 'How to create a roadmap', category: 'Startup', image: 'https://images.pexels.com/photos/933964/pexels-photo-933964.jpeg' },
  { id: 2, title: 'Learning new technology', category: 'Technology', image: 'https://images.pexels.com/photos/3184585/pexels-photo-3184585.jpeg' },
  { id: 3, title: 'Tips for getting the most out of apps', category: 'Technology', image: 'https://images.pexels.com/photos/2451568/pexels-photo-2451568.jpeg' },
  { id: 4, title: 'The New Way of Study', category: 'Startup', image: 'https://images.pexels.com/photos/3215527/pexels-photo-3215527.jpeg' },
  { id: 5, title: 'The New Way of Study', category: 'Lifestyle', image: 'https://images.pexels.com/photos/5922677/pexels-photo-5922677.jpeg' },
  { id: 6, title: 'The New Way of Study', category: 'Technology', image: 'https://images.pexels.com/photos/7683734/pexels-photo-7683734.jpeg' },
  { id: 7, title: 'The New Way of Study', category: 'Lifestyle', image: 'https://images.pexels.com/photos/3182786/pexels-photo-3182786.jpeg' },
  { id: 8, title: 'The New Way of Study', category: 'Startup', image: 'https://images.pexels.com/photos/7245795/pexels-photo-7245795.jpeg' },
  { id: 9, title: 'The New Way of Study', category: 'Lifestyle', image: 'https://images.pexels.com/photos/3471028/pexels-photo-3471028.jpeg' },
  { id: 10, title: 'The New Way of Study', category: 'Finance', image: 'https://images.pexels.com/photos/34118215/pexels-photo-34118215.jpeg' },


];
function First  () {
    const navigate = useNavigate()
     const [activeTab, setActiveTab] = useState('All');

  // Filter logic
  const filteredPosts = activeTab === 'All' 
    ? BLOG_POSTS 
    : BLOG_POSTS.filter(post => post.category === activeTab);
  return (
    <div className='h-screen'>
        <div className="max-w-6xl mx-auto p-4 flex justify-between mt-8">
      <div className="flex flex-row">
       <img width="64" height="64" src="https://img.icons8.com/external-xnimrodx-lineal-gradient-xnimrodx/64/external-vlog-stay-at-home-xnimrodx-lineal-gradient-xnimrodx.png" alt="external-vlog-stay-at-home-xnimrodx-lineal-gradient-xnimrodx"/>
    <h1 className="font-bold text-4xl ">Akblog </h1>
      </div>
    <div className="flex flex-row gap-5">
      <h1 className="capitalize text-xl text-center font-bold h-10 w-45 border-2 rounded-4xl bg-gradient-to-r from-gray-300 to-purple-300 p-1"><button onClick={()=>navigate("/data")} className='hover:cursor-pointer'> Registered →</button></h1>
      <h1 className="capitalize text-xl text-center font-bold h-10 w-30 border-2 rounded-4xl bg-gradient-to-r from-gray-300 to-purple-300 p-1"><button onClick={()=>navigate("/login")} className='hover:cursor-pointer'> LogIn →</button></h1>
    </div>
  </div>
      <div className='h-200 w-400  ml-10 mt-10 '>
        <div className='w-90 h-10 border-2 border-purple-600 flex ml-160 rounded-4xl justify-center mt-40'>
            <h1 className='text-center text-xl capitalize mt-1 ml-3'>new : ai features intigrades </h1><img className='ml-3' width="35" height="64" src="https://img.icons8.com/nolan/64/star.png" alt="star"/></div>
      <h1 className='text-8xl capitalize text-center mt-5 font-bold bg-gradient-to-r from-gray-700 to-purple-600 bg-clip-text text-transparent'> your own blogging <br/> platform. </h1>
      <p className='capitalize text-center mt-8 '>This is your space to think out loud, to share what matters, and to write without filters.<br/> Whether it's one word or a thousand, your story starts right here.</p>
        <div className="flex justify-center mt-10">
      
      <div className="flex items-center border border-gray-300 rounded-lg p-2 w-[700px] bg-gray-100">
        
        <input
          type="text"
          placeholder="Search for blogs"
          className="flex-1 bg-transparent outline-none px-3 text-gray-600"/>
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
                ? 'bg-purple-600 text-white' 
                : 'text-gray-500 hover:text-purple-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* --- Blog Grid --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredPosts.map((post) => (
          <div key={post.id} className="group cursor-pointer">
            <div className="overflow-hidden rounded-xl mb-4">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <span className="text-xl font-semibold text-purple-600 bg-purple-50 px-3 py-1 rounded-md">
              {post.category}
            </span>
            <h3 className="mt-3 text-2xl font-bold text-gray-800 leading-tight">
              {post.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
    </div>




         {/* <div className='grid grid-cols-4 ml-20'>
        <motion.div  whileHover={{ scale: 1.05, }} className='border-1 border-gray-400 h-120 w-80  mt-30 rounded-xl'>
            <div className='h-40 '><img className='rounded-t-xl' width="full" height="64" src="https://images.pexels.com/photos/933964/pexels-photo-933964.jpeg" alt=""/></div>
            <div className='h-80 '><h1 className='capitalize ml-3.5 mt-20 text-1xl h-7 w-23 border-2 text-purple-800 text-center rounded-2xl bg-purple-200'>lifestyle</h1><p className='text-black capitalize ml-3 p-1 text-xl font-bold mt-5'>A Simple Step-by-Step Guide to Managing Your Lifestyle</p><p className='capitalize text-gray-400 p-1 ml-3'>A Simple Step-by-Step Guide to Managing Your Lifestyle</p>
            </div>
            </motion.div>
          <motion.div  whileHover={{ scale: 1.05, }} className='border-1 border-gray-400 h-120 w-80  mt-30 rounded-xl'>
            <div className='h-40 '><img className='rounded-t-xl' width="full" height="64" src="https://images.pexels.com/photos/3184585/pexels-photo-3184585.jpeg" alt=""/></div>
            <div className='h-80 '><h1 className='capitalize ml-3.5 mt-20 text-1xl h-7 w-23 border-2 text-purple-800 text-center rounded-2xl bg-purple-200'>startup</h1><p className='text-black capitalize ml-3 p-1 text-xl font-bold mt-5'>How to create an effective startup roadmap or ideas</p><p className='capitalize text-gray-400 p-1 ml-3'>Creating an effective startup roadmap helps you turn an idea into a structure</p>
            </div>
            </motion.div>
              <motion.div  whileHover={{ scale: 1.05, }} className='border-1 border-gray-400 h-120 w-80  mt-30 rounded-xl'>
            <div className='h-40 '><img className='rounded-t-xl' width="full" height="64" src="https://images.pexels.com/photos/2451568/pexels-photo-2451568.jpeg" alt=""/></div>
            <div className='h-80 '><h1 className='capitalize ml-3.5 mt-20 text-1xl h-7 w-28 border-2 text-purple-800 text-center rounded-2xl bg-purple-200'>technology</h1><p className='text-black capitalize ml-3 p-1 text-xl font-bold mt-5'>Learning new technology to boost your career in software</p><p className='capitalize text-gray-400 p-1 ml-3'>Learning New Tech to Boost Your Software Career</p>
            </div>
            </motion.div>
            <motion.div  whileHover={{ scale: 1.05, }} className='border-1 border-gray-400 h-120 w-80 mt-30 rounded-xl'>
            <div className='h-40 '><img className='rounded-t-xl' width="full" height="64" src="https://images.pexels.com/photos/5922677/pexels-photo-5922677.jpeg" alt=""/></div>
            <div className='h-80 '><h1 className='capitalize ml-3.5 mt-20 text-1xl h-7 w-28 border-2 text-purple-800 text-center rounded-2xl bg-purple-200'>technology</h1><p className='text-black capitalize ml-3 p-1 text-xl font-bold mt-5'>Tips for getting the most out of apps and software</p><p className='capitalize text-gray-400 p-1 ml-3'>Tips for Getting the Most Out of Apps and Software We use tons of app</p>
            </div>
            </motion.div>

             <motion.div  whileHover={{ scale: 1.05, }} className='border-1 border-gray-400 h-120 w-80  mt-30 rounded-xl'>
            <div className='h-40 '><img className='rounded-t-xl' width="full" height="64" src="" alt=""/></div>
            <div className='h-80 '><h1 className='capitalize ml-3.5 mt-20 text-1xl h-7 w-23 border-2 text-purple-800 text-center rounded-2xl bg-purple-200'>lifestyle</h1><p className='text-black capitalize ml-3 p-1 text-xl font-bold mt-5'>Enhancing your skills and capturing memorable moments</p><p className='capitalize text-gray-400 p-1 ml-3'>Enhancing Your Skills and Capturing Memorable Moments In today’s fast</p>
            </div>
            </motion.div>
            <motion.div  whileHover={{ scale: 1.05, }} className='border-1 border-gray-400 h-120 w-80  mt-30 rounded-xl'>
            <div className='h-40 '><img className='rounded-t-xl' width="full" height="64" src="" alt=""/></div>
            <div className='h-80 '><h1 className='capitalize ml-3.5 mt-20 text-1xl h-7 w-23 border-2 text-purple-800 text-center rounded-2xl bg-purple-200'>startup</h1><p className='text-black capitalize ml-3 p-1 text-xl font-bold mt-5'>Maximizing returns by minimizing resources in your startup</p><p className='capitalize text-gray-400 p-1 ml-3'>Maximizing Returns by Minimizing Resources in Your Startup Startups t</p>
            </div>
            </motion.div>
              <motion.div  whileHover={{ scale: 1.05, }} className='border-1 border-gray-400 h-120 w-80  mt-30 rounded-xl'>
            <div className='h-40 '><img className='rounded-t-xl' width="full" height="64" src="" alt=""/></div>
            <div className='h-80 '><h1 className='capitalize ml-3.5 mt-20 text-1xl h-7 w-28 border-2 text-purple-800 text-center rounded-2xl bg-purple-200'>finance</h1><p className='text-black capitalize ml-3 p-1 text-xl font-bold mt-5'>Taxes on Luxury Houses</p><p className='capitalize text-gray-400 p-1 ml-3'>Luxury Home Taxes: Are They Fair, and What Do They Mean for the Market?</p>
            </div>
            </motion.div>
            <motion.div  whileHover={{ scale: 1.05, }} className='border-1 border-gray-400 h-120 w-80 mt-30 rounded-xl'>
            <div className='h-40 '><img className='rounded-t-xl' width="full" height="64" src="" alt=""/></div>
            <div className='h-80 '><h1 className='capitalize ml-3.5 mt-20 text-1xl h-7 w-28 border-2 text-purple-800 text-center rounded-2xl bg-purple-200'>startup</h1><p className='text-black capitalize ml-3 p-1 text-xl font-bold mt-5'>The New Way of Study</p><p className='capitalize text-gray-400 p-1 ml-3'>The New Way of Study: Ditching the Old, Embracing the Now For years,</p>
            </div>
            </motion.div>
            <motion.div  whileHover={{ scale: 1.05, }} className='border-1 border-gray-400 h-120 w-80  mt-30 rounded-xl'>
            <div className='h-40 '><img className='rounded-t-xl' width="full" height="64" src="" alt=""/></div>
            <div className='h-80 '><h1 className='capitalize ml-3.5 mt-20 text-1xl h-7 w-28 border-2 text-purple-800 text-center rounded-2xl bg-purple-200'>lifestyle</h1><p className='text-black capitalize ml-3 p-1 text-xl font-bold mt-5'>Importance of Tourism</p><p className='capitalize text-gray-400 p-1 ml-3'>Beyond Postcards: Why Tourism Matters More Than You Think The word co</p>
            </div>
            </motion.div>
            <motion.div  whileHover={{ scale: 1.05, }} className='border-1 border-gray-400 h-120 w-80 mt-30 rounded-xl'>
            <div className='h-40 '><img className='rounded-t-xl' width="full" height="64" src="" alt=""/></div>
            <div className='h-80 '><h1 className='capitalize ml-3.5 mt-20 text-1xl h-7 w-28 border-2 text-purple-800 text-center rounded-2xl bg-purple-200'>technology</h1><p className='text-black capitalize ml-3 p-1 text-xl font-bold mt-5'>The Rise of Artificial Intelligence in Modern Technology</p><p className='capitalize text-gray-400 p-1 ml-3'>AI is Everywhere: How Artificial Intelligence is Taking Over</p>
            </div>
            </motion.div>
        </div> */}
        
        <div className=' text-center mt-60'>
           <h2 className="text-5xl font-bold text-gray-900 mb-3">
          Never Miss a Blog!
        </h2>
        <p className="text-gray-500 text-2xl">
          Subscribe to get the latest blog, new tech, and exclusive news.
        </p>
          <input
            type="email"
            placeholder="Enter your email id"
            className="w-150 sm:flex-1 px-4 py-3 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 mt-15"
           ></input>
          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-3 bg-purple-600 text-white font-semibold rounded-r-lg hover:bg-purple-700 transition"
          >
            Subscribe
          </button>
          
       </div>
       <footer className=" text-gray-600 pt-70">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Logo + Description */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div><img width="64" height="64" src="https://img.icons8.com/external-xnimrodx-lineal-gradient-xnimrodx/64/external-vlog-stay-at-home-xnimrodx-lineal-gradient-xnimrodx.png" alt="external-vlog-stay-at-home-xnimrodx-lineal-gradient-xnimrodx"/></div>
            <h2 className="text-4xl font-bold text-gray-900 ">Akblog</h2>
          </div>
          <p className="text-xl leading-relaxed">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
            Rerum unde quaerat eveniet cumque accusamus atque qui error quo enim fugiat?
          </p>
        </div>

        {/* Quick Links */}
        <div className='ml-20'>
          <h3 className="font-semibold text-gray-900 mb-4  text-2xl">Quick Links</h3>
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
          <h3 className="font-semibold text-gray-900 mb-4 text-2xl">Need Help?</h3>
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
          <h3 className="font-semibold text-gray-900 mb-4 text-2xl">Follow Us</h3>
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
      </div>
      
   
  )
}

export default First