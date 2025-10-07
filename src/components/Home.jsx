import React, { useContext } from "react";
import RecipeCard from "./RecipeCard";
import { MyStore } from "../context/MyContext";

const Home = () => {
  const { recipes } = useContext(MyStore);

  return (
    <div className="min-h-screen w-full flex gap-5 p-4">
      {recipes.length ? (
        recipes.map((elem, i) => {
          return <RecipeCard key={i} elem={elem} />;
        })
      ) : (
        <div className="h-100 w-full flex justify-center items-center">
          <h1 className="font-bold text-6xl text-center">
            No Recipes Added here
          </h1>
        </div>
      )}
    </div>
  );
};

export default Home;
