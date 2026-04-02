import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Data from './component/Data'
import Show from './component/Show'
import First from "./component/First";
import Login from "./component/Login";
import Dashboard from "./component/Dashboard";
import Addblog from "./component/Addblog";
import Bloglist from "./component/Bloglist";
import Comments from "./component/Comments";
import { Toaster } from "react-hot-toast";

import ManageUsers from "./component/ManageUsers";
import BlogDetails from "./component/Blogdetails";
import Editprofile from "./component/Editprofile";
import Viewprofile from "./component/Viewprofile";

function App() {


  return (
    <div>
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<First />} />
        <Route path="/data" element={<Data />} />
      <Route path="/show" element={<Show />} />
      <Route path="/login" element={<Login />} />
       
        
            <Route path="/show" element={<Dashboard />} />
            <Route path="/addblog" element={<Addblog />} />
            <Route path="/bloglist" element={<Bloglist />} />
            <Route path="/comments" element={<Comments />} />
             <Route path="/blog/:id" element={<BlogDetails />} />
              <Route path="/manage-users" element={<ManageUsers />} />
              <Route path="/editprofile" element={<Editprofile />} />
               <Route path="/viewprofile" element={<Viewprofile />} />
      </Routes>

    </BrowserRouter>
    <>
  <Toaster position="top-center" />

</>
  
</div>
  )
}

export default App
