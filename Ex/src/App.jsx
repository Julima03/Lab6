import React from "react";
import Greeting from "./Greeting";
import BigCats from "./BigCats";
import Emoji from "./Emoji";
import Calculator from "./Calculator";

function App() {
  return (
    <div className="container mt-4">
      <Greeting name="Juliana">Welcome to the Big Cat App!</Greeting>
      <Emoji />
      <BigCats />
      <Calculator />
    </div>
  );
}

export default App;
