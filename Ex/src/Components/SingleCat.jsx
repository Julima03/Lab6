import React from "react";

const SingleCat = ({ cat, onDelete }) => {
  return (
    <div className="card m-2" style={{ width: "200px" }}>
      <img src={cat.image} alt={cat.name} className="card-img-top" />
      <div className="card-body">
        <h5 className="card-title">{cat.name}</h5>
        <p className="card-text">
          <em>{cat.latinName}</em>
        </p>
        <button
          onClick={() => onDelete(cat.id)}
          className="btn btn-danger btn-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default SingleCat;
