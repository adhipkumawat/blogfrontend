import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
export default function Login() {
const [showPassword, setShowPassword] = useState(false);
 const VITE_SOME_KEY=import.meta.env.VITE_SOME_KEY;
    const navigate = useNavigate()
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const result = await axios.post("${VITE_SOME_KEY}/login", form);

    console.log("LOGIN RESPONSE:", result.data);

    // ✅ CHECK FIRST
    if (!result.data.token) {
      alert(result.data.message); // show error from backend
      return;
    }

    // ✅ SAFE STORE
    localStorage.setItem("token", result.data.token);
    console.log("Saved Token:", localStorage.getItem("token"));
    try {
      const payload = JSON.parse(atob(result.data.token.split(".")[1]));
      localStorage.setItem("role", payload.role);
    } catch (err) {
      console.log("Token decode failed");
    }

    navigate("/show");

  } catch (error) {
    console.log(error);
    alert("Login failed");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center">
      
      {/* Left Side */}
      <div className=" w-1/2 items-center justify-center h-150 ml-35 border-8 bg-black/20 rounded-3xl">
       <h1 className="mt-50 text-7xl capitalize text-center font-bold bg-gradient-to-r from-gray-700 to-purple-600 bg-clip-text text-transparent">welcome back !</h1>      
       <p className="text-center mt-8 text-2xl text-gray-500">Join us and organize you work quickly <br/> and conveniently. </p>
        <div className="flex justify-center gap-4 mt-25 ml-2">
            <button className=" rounded-full hover:cursor-pointer"><img width="35" height="50" src="https://img.icons8.com/ios-filled/50/google-logo.png" alt="google-logo"/></button>
            <button className=" rounded-full hover:cursor-pointer"><img width="35" height="50" src="https://img.icons8.com/ios-filled/50/microsoft.png" alt="microsoft"/></button>
            <button className="rounded-full hover:cursor-pointer"><img width="40" height="64" src="https://img.icons8.com/glyph-neue/64/github.png" alt="github"/></button>
          </div>
       </div>

      {/* Right Side (Form) */}
      <div className="w-full md:w-1/2 flex items-center justify-center">
        
        <div className="w-120 h-150 p-10 rounded-2xl shadow-xl bg-black/20 border-8">
          <img className="ml-35" width="100" height="96" src="https://img.icons8.com/fluency/96/user-male-circle--v1.png" alt="user-male-circle--v1"/>
          <h2 className="text-5xl font-bold mb-6 text-center">
            Login
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4 mt-15">
            
            {/* Email */}
            <div>
              <label className="text-2xl">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full mt-1 p-2 rounded-lg bg-black/60 text-white outline-none focus:border-blue-500"
                required
              />
            </div>

            {/* Password */}
         <div className="relative">
  <label className="text-2xl">Password</label>

  <input
    type={showPassword ? "text" : "password"}
    name="password"
    value={form.password}
    onChange={handleChange}
    placeholder="Enter your password"
    className="w-full mt-1 p-2 pr-10 rounded-lg bg-black/60 text-white outline-none border focus:border-blue-500"
    required
  />

  {/* 👁 Eye Button */}
  <span
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-3 top-12.5 cursor-pointer text-white"
  >
     {showPassword ? <FaEyeSlash /> : <FaEye />}
  </span>
</div>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-2 bg-blue-500 rounded-lg text-xl text-white font-semibold hover:bg-blue-600 transition"
            >
              Sign In
            </button>

          </form>

          {/* Extra Links */}
          <p className="text-xl mt-4 text-center">
            Don’t have an account?{" "}
            <button onClick={()=>navigate("/data")} className="text-blue-700 cursor-pointer hover:underline">
              Sign up
            </button>
          </p>

        </div>
      </div>
    </div>
  );
}