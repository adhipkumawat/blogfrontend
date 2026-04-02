import { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
import { useNavigate } from "react-router-dom";
import { Home, PlusSquare, List, MessageCircle } from "lucide-react";
import Addblog from "./Addblog";
import BlogList from "./Bloglist";
import Comments from "./Comments";
import ViewProfile from "./Viewprofile";
import EditProfile from "./Editprofile";
import ManageUsers from "./ManageUsers";
function Show() {
 const role = localStorage.getItem("role");

  const [active, setActive] = useState("Dashboard");
   const VITE_SOME_KEY=import.meta.env.VITE_SOME_KEY;
 const [open, setOpen] = useState(false);
const [user, setUser] = useState(null);
 const navigate = useNavigate()
  
  const menu = [
    { name: "Dashboard",path: "/dashboard", icon: <Home size={20} /> },
    { name: "Add blogs",path: "/addblog", icon: <PlusSquare size={20} /> },
    { name: "Blog lists",path: "/bloglist", icon: <List size={20} /> },
    { name: "Comments",path: "/comments", icon: <MessageCircle size={20} /> },
      // 👇 ADD THIS (ONLY FOR ADMIN)
  ...(role === "admin"
    ? [
        {
          name: "Manage Users",
          path: "/manage-users",
          icon: <List size={20} />,
        },
      ]
    : []),
   
];
useEffect(() => {
  const token = localStorage.getItem("token");

  if (token) {
    try {
      const decoded = JSON.parse(atob(token.split(".")[1]));

      console.log("USER:", decoded); // debug

      setUser(decoded);
    } catch (err) {
      console.log("Invalid token");
    }
  }
}, []);
 console.log(user);
  return (
    <div className=" ">

    <div className="flex flex-row justify-between p-5 border-4 fixed left-0 top-0 w-full bg-white dark:bg-black">
  <div className="text-3xl font-bold ">Akblog Users</div>

  {/* 👇 THIS IS NEW */}
  <div className="flex items-center gap-4">
    
    {/* Home Button */}
   <button
  onClick={() => navigate("/")}
  className="flex items-center gap-2 px-5 py-2 rounded-lg 
 font-semibold shadow-md 
  hover:scale-105 hover:shadow-lg transition-all duration-300"
>
  ← Back Home
</button>
<div className="relative">
  
  {/* Avatar */}
 <div
  className="h-10 w-10 flex items-center justify-center bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full cursor-pointer font-bold uppercase"
  onClick={() => setOpen(!open)}
>
 <div className="w-10 h-10 rounded-full overflow-hidden bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white">

  {user?.avatar ? (
    <img
      src={`${VITE_SOME_KEY}/uploads/${user.avatar}?t=${Date.now()}`}
      alt="avatar"
      className="w-full h-full object-cover"
    />
  ) : (
    user?.email?.[0]?.toUpperCase()
  )}

</div>
</div>

  


 {open && (
  <div className="absolute right-0 mt-3 w-64 backdrop-blur-xl bg-white/80 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-700 shadow-2xl rounded-2xl p-4 z-50 animate-fadeIn">

    {/* 🔥 USER INFO */}
    <div className="flex items-center gap-3 pb-3 border-b border-gray-200 dark:border-gray-700">
      
      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
        {user?.email ? user.email[0].toUpperCase() : "U"}
      </div>

      <div>
        <p className="font-semibold text-gray-800 dark:text-white">
          {user?.name || "User"}
        </p>
        <p className="text-sm text-gray-500 truncate">
          {user?.email || "No Email"}
        </p>
      </div>
    </div>

    {/* 🔥 MENU ITEMS */}
    <div className="mt-3 flex flex-col gap-1">

      <button
       onClick={() => {
  setActive("View Profile");
  setOpen(false);
}}
        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-800 transition"
      >
        👤 <span>View Profile</span>
      </button>

      <button
       onClick={() => {
  setActive("Edit Profile");
  setOpen(false);
}}
        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-800 transition"
      >
        ✏️ <span>Edit Profile</span>
      </button>

      <div className="border-t my-2 border-gray-200 dark:border-gray-700"></div>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          navigate("/");
        }}
        className="flex items-center gap-3 px-3 py-2 rounded-lg text-red-500 hover:bg-red-100 dark:hover:bg-red-800 transition"
      >
        🚪 <span>Logout</span>
      </button>

    </div>
  </div>
)}
</div>
  
  </div>
</div>
    {/* SINGLE CONTAINER */}
   <div className="flex flex-row ">

  {/* Sidebar */}
  <div className="w-75 h-screen bg-white dark:bg-black p-4 fixed mt-21.5 border-2">
    {menu.map((item) => (
      <div
        key={item.name}
        onClick={() => setActive(item.name)}
        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer mb-2 
          ${active === item.name
            ? "bg-purple-200 border-r-4 border-purple-600"
            : "hover:bg-gray-200"}
        `}
      >
        {item.icon}
        <span className="text-lg">{item.name}</span>
      </div>
    ))}
  </div>

  {/* 🔥 MAIN CONTENT AREA */}
  <div className="flex-1 p-5 ml-65 mt-16  ">

    {active === "Dashboard" && <Dashboard />}

    {active === "Add blogs" && <h1><Addblog/></h1>}

    {active === "Blog lists" && <h1><BlogList/></h1>}

    {active === "Comments" && <h1><Comments/></h1>}

    {active === "Manage Users" && <ManageUsers />}

      {active === "View Profile" && <ViewProfile />}
{active === "Edit Profile" && <EditProfile />} 

  </div>

</div>
</div>

  
  );
}

export default Show;





