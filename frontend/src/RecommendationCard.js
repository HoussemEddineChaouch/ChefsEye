import React from "react";

// Utility function to extract filename from the image path for alt text
const getAltText = (path) => {
  const filename = path.split("/").pop().split(".")[0];
  return filename.replace(/[^a-zA-Z]/g, " ");
};

// Recommendation Card Component
const RecommendationCard = ({ item }) => {
  return (
    <div className="w-[350px] bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 flex gap-4">
        <h3 className="text-xl font-semibold text-green-800">
          Recommendation {item.position}
        </h3>
        <span className="similarity-badge text-sm text-white bg-green-500 rounded-full px-3 py-1">
          Similarity: {(item.similarity * 100).toFixed(1)}%
        </span>
      </div>
      <div className="image-container">
        <img
          src={`http://localhost:5000/dataset/${item.image_path
            .split("/")
            .slice(1)
            .join("/")}`}
          alt={getAltText(item.image_path)}
          className="w-full h-48 object-cover"
        />
      </div>
      <div className="product-info p-4">
        <p className="product-category text-sm text-gray-600">
          {item.image_path.split("/")[2].replace(/_/g, " ")}
        </p>
        <p className="product-id text-sm text-gray-500">
          ID: {item.image_path.split("/")[3].split("_")[0]}
        </p>
      </div>
    </div>
  );
};

export default RecommendationCard;
