import React from "react";
import ProductCard from "./ProductCard";

const ProductList = () => {
  const products = [
    {
      id:1,
      title: "Diary",
      price: 499,
      isAvailable: true,
      discount: 10,
      image: "/images/products/diary.png",
    },
    {
      id:2,
      title: "Erasor",
      price: 50,
      isAvailable: false, // Out of Stock
      image: "/images/products/erasor.png",
    },
    {
      id:3,
      title: "Marker",
      price: 129,
      isAvailable: true,
      discount: 5,
      image: "/images/products/marker.png",
    },
    {
      id:4,
      title: "Pen",
      price: 7999,
      isAvailable: true,
      discount: 15,
      image: "/images/products/pen.png",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-pink-50 flex flex-col items-center py-10">
      <h1 className="text-4xl font-extrabold text-indigo-700 mb-8">
        🛒 Product Listings
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
