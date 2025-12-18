import React, { useState } from "react";
import SingleCat from "./SingleCat";
import AddCatForm from "./AddCatForm";

import cheetahImg from "../assets/Cheetah.jpg";
import cougarImg from "../assets/cougar.jpg";
import jaguarImg from "../assets/jaguar.jpg";
import leopardImg from "../assets/leopard.jpg";
import lionImg from "../assets/lion.jpg";
import snowLeopardImg from "../assets/snow leopard.jpg";
import tigerImg from "../assets/tiger.jpg";

const initialCats = [
  {
    id: 1,
    name: "Cheetah",
    latinName: "Acinonyx jubatus",
    image: cheetahImg,
  },
  {
    id: 2,
    name: "Cougar",
    latinName: "Puma concolor",
    image: cougarImg,
  },
  {
    id: 3,
    name: "Jaguar",
    latinName: "Panthera onca",
    image: jaguarImg,
  },
  {
    id: 4,
    name: "Leopard",
    latinName: "Panthera pardus",
    image: leopardImg,
  },
  {
    id: 5,
    name: "Lion",
    latinName: "Panthera leo",
    image: lionImg,
  },
  {
    id: 6,
    name: "Snow leopard",
    latinName: "Panthera uncia",
    image: snowLeopardImg,
  },
  {
    id: 7,
    name: "Tiger",
    latinName: "Panthera tigris",
    image: tigerImg,
  },
];

const BigCats = () => {
  const [cats, setCats] = useState(initialCats);

  const deleteCat = (id) => {
    setCats(cats.filter((cat) => cat.id !== id));
  };

  const addCat = (newCat) => {
    setCats([...cats, { ...newCat, id: Date.now() }]);
  };

  const sortCats = () =>
    setCats([...cats].sort((a, b) => a.name.localeCompare(b.name)));

  const reverseCats = () => setCats([...cats].reverse());

  const filterPanthera = () =>
    setCats(initialCats.filter((c) => c.latinName.startsWith("Panthera")));

  const resetCats = () => setCats(initialCats);

  return (
    <div>
      <h2>Big Cats</h2>

      <div className="mb-2">
        <button onClick={sortCats} className="btn btn-primary m-1">
          Sort Alphabetically
        </button>
        <button onClick={reverseCats} className="btn btn-secondary m-1">
          Reverse
        </button>
        <button onClick={filterPanthera} className="btn btn-warning m-1">
          Filter Panthera
        </button>
        <button onClick={resetCats} className="btn btn-info m-1">
          Reset
        </button>
      </div>

      <AddCatForm addCat={addCat} />

      <div className="d-flex flex-wrap">
        {cats.map((cat) => (
          <SingleCat key={cat.id} cat={cat} onDelete={deleteCat} />
        ))}
      </div>
    </div>
  );
};

export default BigCats;
