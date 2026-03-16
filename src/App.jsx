import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Data from './components/Data'
import Show from './components/Show'
import First from "./components/First";

function App() {


  return (
    <div>
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<First />} />
        <Route path="/data" element={<Data />} />
      <Route path="/show" element={<Show />} />
      </Routes>
    </BrowserRouter>
  
</div>
  )
}

export default App
