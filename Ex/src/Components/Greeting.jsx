import React from "react";

const Greeting = ({ name, children }) => {
  const displayName = name || "World";
  return (
    <div>
      <h2>Hello {displayName}</h2>
      {children && <p>{children}</p>}
    </div>
  );
};

export default Greeting;
