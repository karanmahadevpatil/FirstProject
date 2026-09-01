import { useState } from 'react';
import './App.css';
import { Navigate } from "react-router-dom";

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import Men from './pages/Men';

import { Routes, Route } from 'react-router-dom';
import Women from './pages/Women';
import Kids from './pages/Kids';
import Beauty from './pages/Beauty';
import Home1 from './pages/Home1';
import Login from './pages/Profile/Login';
import Wishlist from './pages/Wishlist';
import Bag from './pages/Bag';
import MenMaindashboard from './pages/Men/Maindashboard';
import WomenMaindashboard from './pages/Women/Maindashboard';
import Register from './pages/Profile/Register';

import Profile from './pages/Profile/Profile';
import Discount from './pages/Men/Discount';



function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Kids" element={<Kids />} />
        <Route path="/Beauty" element={<Beauty />} />
        <Route path="/Home1" element={<Home1 />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Wishlist" element={<Wishlist />} />
        <Route path="/Bag" element={<Bag />} />
        

        <Route path='/register' element={<Register />} />
        <Route path="/profile" element={localStorage.getItem("loggedInUser") ? (<Profile />):(<Navigate to="/Login" />)} />


        <Route path="/Men" element={<Men />}>
          <Route index element={<MenMaindashboard />} />
          {/* <Route path="brand" element={<Brand />} /> */}
          {/* <Route path="category" element={<Category />} />
          <Route path="price" element={<Price />} />
          <Route path='discount' element={<Discount/>}/> */}
        </Route>

        <Route path="/Women" element={<Women />}>
          <Route index element={<WomenMaindashboard />} />
        </Route>

      </Routes>

      <Footer />
    </>
  );
}

export default App;