import React, { useState } from "react";

const Emoji = () => {
  const [mood, setMood] = useState(true); // true = happy, false = sad
  return (
    <div>
      <span style={{ fontSize: "2rem" }}>{mood ? "😃" : "😢"}</span>
      <button
        onClick={() => setMood(!mood)}
        className="btn btn-primary btn-sm m-2"
      >
        Change Mood
      </button>
    </div>
  );
};

export default Emoji;
