import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import UserLoans from "./pages/UserLoans";
import AdminBanks from "./pages/admin/AdminBanks";
import AdminLoans from "./pages/admin/AdminLoans";
import Navbar from "./pages/Navbar";
import AdminLoanManagement from "./pages/admin/AdminLoanManagement";
import About from "./pages/About";
import Contact from "./pages/Contact";
import UserBanks from "./pages/UserBanks";

function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
       <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/user/banks" element={<UserBanks/>}/>
        <Route path="/user/loans" element={<UserLoans />} />
        <Route path="/admin/banks" element={<AdminBanks />} />
        <Route path="/admin/loans-management" element={<AdminLoanManagement/>}/>
        <Route path="/admin/loans" element={<AdminLoans />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
