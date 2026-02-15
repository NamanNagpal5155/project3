import React, { useState } from "react";

function Button({ text, color = "primary", size = "md", disabled, onClick }) {

  const baseStyle =
    "rounded-lg font-semibold transition duration-200 focus:outline-none";

  const sizeStyle = {
    sm: "px-3 py-1 text-sm",
    md: "px-5 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const colorStyle = {
    primary: "bg-blue-500 hover:bg-blue-600 text-white",
    secondary: "bg-gray-500 hover:bg-gray-600 text-white",
    danger: "bg-red-500 hover:bg-red-600 text-white",
    success: "bg-green-500 hover:bg-green-600 text-white",
  };

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyle} ${sizeStyle[size]} ${colorStyle[color]} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      {text}
    </button>
  );
}

function BasicProps() {
  const [clickcount, setclickcount] = useState(0);

  return (
    <section className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Basic Props</h1>

      <p className="text-white-600 mb-6">
        Lorem ipsum dolor sit amet consectetur adipisicing elit count {clickcount}
      </p>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Different Colors</h3>

        <div className="flex flex-wrap gap-4">
          <Button
            text="Primary Button"
            color="primary"
            disabled={true}
            onClick={() => setclickcount(clickcount + 1)}
          />

          <Button
            text="Secondary Button"
            color="secondary"
            onClick={() => setclickcount(clickcount + 1)}
          />

          <Button
            text="Danger Button"
            color="danger"
            onClick={() => setclickcount(clickcount + 1)}
          />

          <Button
            text="Success Button"
            color="success"
            onClick={() => setclickcount(clickcount + 1)}
          />
        </div>

        <p className="mt-4 text-lg font-medium">
          Click Count: {clickcount}
        </p>
      </div>
    </section>
  );
}

export default BasicProps;
