import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "../components/Home";
import Chef from "../components/Chef";
import AddRecipes from "../components/AddRecipes";

const AppRouter = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chef" element={<Chef />} />
        <Route path="/add-recipe" element={<AddRecipes />} />
      </Routes>
    </div>
  );
};

export default AppRouter;
