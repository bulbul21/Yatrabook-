import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import SignUp from "./components/SignUP";
import PrivateRoute from "./components/PrivateRoute";
import Home from "./components/Home";
import Bus from "./components/Booking/Bus";
import Car from "./components/Booking/Car";
import Flight from "./components/Booking/Flight";
import Train from "./components/Booking/Train";
import Show from "./components/Booking/Show";
import Hotel from "./components/Booking/Hotel";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/bus" element={<Bus />} />
        <Route path="/train" element={<Train />} />
        <Route path="/car" element={<Car />} />
        <Route path="/flight" element={<Flight />} />
        <Route path="/signup" element={<SignUp />} />
        <Route
          path="/home"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        <Route
          path="/show"
          element={
            <PrivateRoute>
              <Show />
            </PrivateRoute>
          }
        />
        <Route
          path="/hotel"
          element={
            <PrivateRoute>
              <Hotel />
            </PrivateRoute>
          }
        />


      </Routes>
    </BrowserRouter>
  );
}

export default App;