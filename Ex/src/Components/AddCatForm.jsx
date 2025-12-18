import React, { useState } from "react";

const AddCatForm = ({ addCat }) => {
  const [form, setForm] = useState({ name: "", latinName: "", image: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.latinName || !form.image) return;
    addCat(form);
    setForm({ name: "", latinName: "", image: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        className="form-control mb-1"
      />
      <input
        type="text"
        name="latinName"
        placeholder="Latin Name"
        value={form.latinName}
        onChange={handleChange}
        className="form-control mb-1"
      />
      <input
        type="text"
        name="image"
        placeholder="Image URL"
        value={form.image}
        onChange={handleChange}
        className="form-control mb-1"
      />
      <button type="submit" className="btn btn-success">
        Add Cat
      </button>
    </form>
  );
};

export default AddCatForm;
