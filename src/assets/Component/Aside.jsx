import React from "react";

const Aside = ({ selectedTitle }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold">Aside</h2>
      <div>
        <p className="border border-amber-200 shadow-xl rounded-xl p-7">
          {selectedTitle}
        </p>
      </div>
    </div>
  );
};

export default Aside;
