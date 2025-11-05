import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dash from "./pages/Dash";

function App() {
  
  return (
    <>
    <BrowserRouter>
    <Routes>
        <Route path="/" element={< Login/>} />
        <Route path="/register" element={<Register />} />
        <Route path="/dash" element={< Dash/>} />
      </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
