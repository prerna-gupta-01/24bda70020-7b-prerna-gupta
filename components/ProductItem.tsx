"use client";

import { useState } from "react";
import { useProductStore, type Product } from "../store/useProductStore";

export default function ProductItem({ product }: { product: Product }) {
  const deleteProduct = useProductStore((state) => state.deleteProduct);
  const updateQuantity = useProductStore((state) => state.updateQuantity);

  const [draft, setDraft] = useState(String(product.quantity));

  const handleChange = (value: string) => {
    setDraft(value);

    const parsed = parseInt(value, 10);
    if (!isNaN(parsed) && parsed >= 1) {
      updateQuantity(product.id, parsed);
    }
  };

  return (
    <div className="grid grid-cols-4 items-center border-b border-gray-300 px-8 py-6 text-black">
      <div className="text-3xl font-medium">{product.name}</div>

      <div className="text-3xl font-medium">${product.price.toFixed(2)}</div>

      <div>
        <input
          type="number"
          min="1"
          value={draft}
          onChange={(e) => handleChange(e.target.value)}
          className="h-16 w-52 rounded-xl border border-gray-300 bg-white px-6 text-3xl outline-none"
        />
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => deleteProduct(product.id)}
          className="rounded-xl border border-red-500 bg-red-500 px-10 py-4 text-2xl font-semibold text-white shadow-sm hover:bg-red-600"
        >
          Remove
        </button>
      </div>
    </div>
  );
}