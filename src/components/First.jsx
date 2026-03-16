import React from 'react'
import { useNavigate } from "react-router-dom"
function First  () {
    const navigate = useNavigate()
    
  return (
    <div className='h-screen'>
        <div className="max-w-6xl mx-auto p-4 flex justify-between mt-8">
      <div className="flex flex-row">
       <img width="64" height="64" src="https://img.icons8.com/external-xnimrodx-lineal-gradient-xnimrodx/64/external-vlog-stay-at-home-xnimrodx-lineal-gradient-xnimrodx.png" alt="external-vlog-stay-at-home-xnimrodx-lineal-gradient-xnimrodx"/>
    <h1 className="font-bold text-4xl ">Akblog </h1>
      </div>
    <div className="h-10 w-45 border-2 rounded-4xl bg-gradient-to-r from-gray-300 to-purple-300">
      <h1 className="capitalize text-xl text-center font-bold mt-1"><button onClick={()=>navigate("/data")} className='hover:cursor-pointer'> Admin login →</button></h1>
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
      </div>
      
    </div>
  )
}

export default First