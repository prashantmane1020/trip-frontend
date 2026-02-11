import React from 'react';
import { Routes, Route } from 'react-router-dom';

// 🟢 Correct imports including the new MyTrips component
import Home from './components/Home';
import Login from './components/Login';
import TripResult from './components/TripResult';
import MyTrips from './components/MyTrips'; // 🟢 Added this

const App = () => {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/result" element={<TripResult />} />
        <Route path="/my-trips" element={<MyTrips />} /> {/* 🟢 Added this route */}
      </Routes>
    </div>
  );
};

export default App;