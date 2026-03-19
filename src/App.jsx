import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Data from './component/Data'
import Show from './component/Show'
import First from "./component/First";
import Login from "./component/Login";


function App() {


  return (
    <div>
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<First />} />
        <Route path="/data" element={<Data />} />
      <Route path="/show" element={<Show />} />
      <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  
</div>
  )
}

export default App
