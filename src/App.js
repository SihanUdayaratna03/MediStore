 import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./layout/Navbar";
import Home from "./pages/Home";
import AddUser from "./users/AddUser";
import EditUser from "./users/EditUser";
import ViewUser from "./users/ViewUser";

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users/new" element={<AddUser />} />
          <Route path="/users/:id" element={<ViewUser />} />
          <Route path="/users/:id/edit" element={<EditUser />} />
          <Route path="*" element={<div><h2>Not Found</h2><Link to="/">Go Home</Link></div>} />
        </Routes>
      </div>
    </>
  );
}
