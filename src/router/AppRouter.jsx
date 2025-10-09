import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "../components/Home";
import Chef from "../components/Chef";
import AddRecipes from "../components/AddRecipes";
import RecipeDetail from "../components/RecipeDetail";
import AddChef from "../components/AddChef";

const AppRouter = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chef" element={<Chef />} />
        <Route path="/add-recipe" element={<AddRecipes />} />
        <Route path="/recipe/detail/:name" element={<RecipeDetail />} />
        <Route path="/add-chef" element={<AddChef />} />
      </Routes>
    </div>
  );
};

export default AppRouter;
