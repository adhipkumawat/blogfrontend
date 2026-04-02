import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function Data  ()  {
    const [firstname,setFirstName] = useState("");
     const [lastname,setLastName] = useState("");
     const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const navigate = useNavigate();
 const VITE_SOME_KEY=import.meta.env.VITE_SOME_KEY;
  const handleSubmit = (e)=>{
    e.preventDefault();

    axios.post(`${VITE_SOME_KEY}/register`,{
      firstname:firstname,
      lastname:lastname,
      email:email,
      password:password
    })
   .then(result=>{
    console.log(result);
     navigate("/login");  
  })
    
  }
  return (
    <div>
    
      <div className="flex justify-center items-center h-screen " >
    
      <div className="flex bg-black/20  p-8 rounded-3xl shadow-2xl">

        {/* Left Side Image */}
        <div className="w-150 h-150 bg-white rounded-2xl flex items-center justify-center">
          <img className="rounded-2xl " src="https://i.pinimg.com/736x/b8/42/58/b842583b2176aace3eab9547d28d1239.jpg" width="400"/>
        </div>

        {/* Right Side Form */}
        <div className="bg-white w-110 h-150 p-10 rounded-2xl ml-6" >
           <h1 onClick={()=>navigate("/login")} className="text-6xl font-bold mb-6 text-center"> Create <br/> account </h1>
               <form onSubmit={handleSubmit} className="mt-10">
                <p className='mt-5 text-xl'> <input className='w-full bg-transparent border-b border-gray-300 focus:outline-none focus:border-purple-600 py-2 text-gray-800 placeholder-gray-400 transition' type="name" placeholder='First Name' onChange={(e)=>setFirstName(e.target.value)}/></p>
                <p className='mt-2  text-xl'> <input className='w-full bg-transparent border-b border-gray-300 focus:outline-none focus:border-purple-600 py-2 text-gray-800 placeholder-gray-400 transition' type="name" placeholder='Last Name' onChange={(e)=>setLastName(e.target.value)}/></p>
                <p className='mt-2 text-xl'> <input className='w-full bg-transparent border-b border-gray-300 focus:outline-none focus:border-purple-600 py-2 text-gray-800 placeholder-gray-400 transition' type="email" placeholder='Email Address'  onChange={(e)=>setEmail(e.target.value)}/></p>
                <p className='mt-2  text-xl'> <input className='w-full bg-transparent border-b border-gray-300 focus:outline-none focus:border-purple-600 py-2 text-gray-800 placeholder-gray-400 transition' type="password" placeholder='Password' onChange={(e)=>setPassword(e.target.value)}/></p>
                
                   <button type="submit"className="w-full bg-green-500 text-white p-2 mt-10 rounded-lg hover:bg-green-600 ml-2">Create account</button>
            </form>

          <p className="text-center mt-5 text-gray-500 ml-2">
            or sign up with
          </p>

          <div className="flex justify-center gap-4 mt-5 ml-2">
            <button className=" rounded-full hover:cursor-pointer"><img width="35" height="50" src="https://img.icons8.com/ios-filled/50/google-logo.png" alt="google-logo"/></button>
            <button className=" rounded-full hover:cursor-pointer"><img width="35" height="50" src="https://img.icons8.com/ios-filled/50/microsoft.png" alt="microsoft"/></button>
            <button className="rounded-full hover:cursor-pointer"><img width="40" height="64" src="https://img.icons8.com/glyph-neue/64/github.png" alt="github"/></button>
          </div>
        </div>
      </div>
      </div>
      
      </div>
  )
}

export default Data














