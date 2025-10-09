import React, { useContext, useEffect, useState } from "react";
import ChefCard from "./ChefCard";
import { useNavigate } from "react-router";
import { MyStore } from "../context/MyContext";

const Chef = () => {
  const navigate = useNavigate();

  const [dummyChefs, setDummyChefs] = useState([
    {
      name: "Ranveer brar",
      speciality: "indian cuisine",
      experience: "15",
      ratings: "4.8",
      pic: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRimLOawqgOXtBqcmva0oIRcY8QM56D-jwLoQ&s",
    },
    {
      name: "Vikas khanna",
      speciality: "Italian",
      experience: "30",
      ratings: "4.1",
      pic: "https://fashionablyfoody.wordpress.com/wp-content/uploads/2013/05/vikas.jpg",
    },
    {
      name: "Dolly Chai",
      speciality: "Indian Tea",
      experience: "5",
      ratings: "2.7",
      pic: "https://images.tv9hindi.com/wp-content/uploads/2024/03/cropped-dolly-chai-latest-update-news-in-hindi.jpg?w=900&enlarge=true",
    },
  ]);

  console.log(dummyChefs);

  let { chefs } = useContext(MyStore);

  useEffect(() => {
    if (chefs.length) {
      chefs.map((elem) => setDummyChefs((prev) => [...prev, elem]));
    }
  }, [chefs.length]);

  return (
    <div className="flex w-full flex-col items-end gap-4 p-4">
      <button
        onClick={() => navigate("/add-chef")}
        className="px-4 py-2 w-40 text-xl  text-white bg-green-600/70 rounded-xl cursor-pointer"
      >
        Add Chef
      </button>
      <div className="flex gap-5 w-full">
        {dummyChefs.map((elem, i) => {
          return <ChefCard key={i} elem={elem} />;
        })}
      </div>
    </div>
  );
};

export default Chef;
