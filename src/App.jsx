import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Data from './components/Data'
import Show from './components/Show'
import First from "./components/First";
import Login from "./components/Login";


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
