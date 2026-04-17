"use client";

import { useState } from "react";

interface CartCounterProps {
    value?: number;
}

export const CartCounter = ({value = 0}: CartCounterProps) => {
  const [count, setCount] = useState(value);

  const handleAdd = () => {
    setCount(count + 1);
  };

  const handleSubstract = () => {
    if (count === 0) return;
    setCount(count - 1);
  };

  return (
    <>
      <span className="text-9xl">{count}</span>

      <div className="flex">
        <button
          className="flex items-center justify-center p-2 rounded-xl bg-gray-900 text-white hover:bg-gray-600 transition-all w-50 mr-2 cursor-pointer"
          onClick={handleAdd}
        >
          Agregar producto
        </button>

        <button
          className="flex items-center justify-center p-2 rounded-xl bg-gray-900 text-white hover:bg-gray-600 transition-all w-50 mr-2 cursor-pointer"
          onClick={handleSubstract}
        >
          Eliminar producto
        </button>
      </div>
    </>
  );
};
