import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function Data  ()  {
    const [firstname,setFirstName] = useState("");
     const [lastname,setLastName] = useState("");
     const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e)=>{
    e.preventDefault();

    axios.post("http://localhost:5000/register",{
      firstname:firstname,
      lastname:lastname,
      email:email,
      password:password
    })
   .then(result=>{
    console.log(result);
     navigate("/show");  
  })
    
  }
  return (
    <div>
    
      <div className="flex justify-center items-center h-screen  bg-gradient-to-r from-gray-400 to-purple-500 " >
    
      <div className="flex bg-black p-8 rounded-3xl shadow-2xl">

        {/* Left Side Image */}
        <div className="w-[450px] bg-white rounded-2xl flex items-center justify-center">
          <img src="https://i.pinimg.com/1200x/e5/48/c4/e548c4a76c21147e8fc867c84cfda13f.jpg"/>
        </div>

        {/* Right Side Form */}
        <div className="bg-white w-[350px] p-8 rounded-2xl ml-6" >
           <h1 className="text-5xl font-bold mb-6 text-center"> Create <br/> account </h1>
               <form onSubmit={handleSubmit}>
                <p className='mt-5 text-xl'> <input className='w-70 h-8 border-2 rounded-2xl p-3' type="name" placeholder='First Name' onChange={(e)=>setFirstName(e.target.value)}/></p>
                <p className='mt-2  text-xl'> <input className='w-70 h-8 border-2 rounded-2xl p-3' type="name" placeholder='Last Name' onChange={(e)=>setLastName(e.target.value)}/></p>
                <p className='mt-2 text-xl'> <input className='w-70 h-8 border-2 rounded-2xl p-3' type="email" placeholder='Email Address'  onChange={(e)=>setEmail(e.target.value)}/></p>
                <p className='mt-2  text-xl'> <input className='w-70 h-8 border-2 rounded-2xl p-3' type="password" placeholder='Password' onChange={(e)=>setPassword(e.target.value)}/></p>
                
                   <button type="submit"className="w-full bg-green-500 text-white p-2 mt-5 rounded-lg hover:bg-green-600">Create account</button>
            </form>

          <p className="text-center mt-4 text-gray-500">
            or sign up with
          </p>

          <div className="flex justify-center gap-4 mt-3">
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














