import React from "react";

const ProductCard = ({ title, price, isAvailable, discount = 10, image }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl p-4 w-72 border border-blue-200 hover:shadow-2xl transition">
      {/* Product Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover rounded-md mb-4"
      />

      {/* Product Title */}
      <h2 className="text-lg font-bold text-purple-700">{title}</h2>

      {/* Price & Discount */}
      <p className="text-pink-700">
        Price: <span className="font-semibold">₹{price}</span>
      </p>
      <p className="text-sm text-green-600">
        Discount: {discount}% off
      </p>

      {/* Availability (Conditional Rendering) */}
      {isAvailable ? (
        <p className="text-sm text-blue-600 font-medium mt-2">
          ✅ Available
        </p>
      ) : (
        <p className="text-sm text-red-600 font-medium mt-2">
          ❌ Out of Stock
        </p>
      )}

      {/* Buy Now Button */}
      <button
        disabled={!isAvailable}
        className={`mt-4 w-full py-2 rounded-lg font-semibold transition 
          ${isAvailable 
            ? "bg-green-500 hover:bg-green-600 text-white" 
            : "bg-red-300 text-red-800 cursor-not-allowed"
          }`}
      >
        {isAvailable ? "Buy Now" : "Unavailable"}
      </button>
    </div>
  );
};



export default ProductCard;
