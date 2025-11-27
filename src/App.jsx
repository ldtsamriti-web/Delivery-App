import React from "react";
import { Routes, Route } from "react-router-dom";
import Screen1 from "./screens/Screen1";
import InternalRole from "./screens/InternalRole";
import ScreenAdmin from "./screens/screenAdmin";
import Screen2 from "./screens/Screen2";
import Screen3 from "./screens/Screen3";
import Screen4 from "./screens/Screen4";
import Screen5 from "./screens/Screen5";
import Screen6 from "./screens/Screen6";
import Screen7 from "./screens/Screen7";
import Screen8 from "./screens/Screen8";
import Screen9 from "./screens/Screen9";
import Screen10 from "./screens/Screen10";
import Screen11 from "./screens/Screen11";
import Screen12 from "./screens/Screen12";
import Screen13 from "./screens/Screen13";
import "./App.css";

export default function App() {
  return (
    <div className="app-root">
      <Routes>
        <Route path="/" element={<Screen1 />} />
        <Route path="/login" element={<Screen2 />} />
        <Route path="/register" element={<Screen3 />} />
        <Route path="/customer/dashboard" element={<Screen4 />} />
        <Route path="/timeslot1" element={<Screen5 />} />
        <Route path="/timeslot2" element={<Screen6 />} />
        <Route path="/timeslot3" element={<Screen7 />} />
        <Route path="/timeslot4" element={<Screen8 />} />
        <Route path="/tracking" element={<Screen9 />} />
        <Route path="/tracking/map" element={<Screen10 />} />
        <Route path="/orders" element={<Screen11 />} />
        <Route path="/location" element={<Screen12 />} />
        <Route path="/delivery/dashboard" element={<Screen13 />} />
        <Route path="*" element={<Screen1 />} />
        <Route path="/internal-role" element={<InternalRole />} />
        <Route path="/admin/dashboard" element={<ScreenAdmin />} />
      </Routes>
    </div>
  );
}
