"use client";

import { useProductStore } from "../store/useProductStore";
import ProductItem from "./ProductItem";

export default function ProductList() {
  const products = useProductStore((state) => state.products);
  const hydrated = useProductStore((state) => state.hydrated);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center text-2xl">
        Loading...
      </div>
    );
  }

  const total = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <div className="mx-auto w-full max-w-7xl bg-[#f5f5f5]">
        <h1 className="border-b border-gray-300 py-8 text-center text-7xl font-bold text-black">
          Cart
        </h1>

        <div className="grid grid-cols-4 border-b border-gray-300 px-8 py-10 text-4xl font-bold text-black">
          <div>Product</div>
          <div>Price</div>
          <div>Quantity</div>
          <div className="text-right">Actions</div>
        </div>

        {products.length === 0 ? (
          <div className="py-16 text-center text-3xl text-gray-600">
            No products in cart.
          </div>
        ) : (
          products.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))
        )}

        <div className="flex justify-end px-8 py-10 text-black">
          <div className="flex items-center gap-8 text-5xl">
            <span>Total:</span>
            <span className="font-bold">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}