import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import Home from './pages/Home';

import Signup from './pages/Signup';
import Login from './pages/Login';
import PassengerDashboard from "./pages/PassengerDashboard";
import DriverDashboard from "./pages/DriverDashboard";







const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
 <BrowserRouter>
   <Routes>
    <Route path="/" element={<Home />}></Route>
   

    <Route path="/signup" element={<Signup />}></Route>
    <Route path="/login" element={<Login />}></Route>
    <Route path="/dashboard" element={<PassengerDashboard />} />
    <Route
  path="/driver-dashboard"
  element={<DriverDashboard />}
/>
    
    
    
   
   
   </Routes>
 
 </BrowserRouter>
);

