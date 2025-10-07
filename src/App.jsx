import React from "react";
import Navigation from "./router/Navigation";
import AppRouter from "./router/AppRouter";

const App = () => {
  return (
    <div className="min-h-screen w-full">
      <Navigation />
      <AppRouter />
    </div>
  );
};

export default App;
