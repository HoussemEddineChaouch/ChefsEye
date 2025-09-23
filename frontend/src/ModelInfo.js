import React from "react";

const ModelInfo = () => {
  return (
    <div className="bg-white  rounded-xl p-6 w-full max-w-xl mx-auto mb-6 mt-12">
      <h2 className="text-xl font-bold text-green-700 mb-2">
        AI-powered Visual Food Recommendation Systems
      </h2>
      <p className="text-gray-700 mb-4">
        Enhance personalized dining experiences by connecting food cravings with
        dish discovery. By analyzing visual patterns in food images, these
        systems instantly suggest meals that match a user’s taste preferences,
        revolutionizing how people explore and choose what to eat.
      </p>
      <div className="flex flex-wrap gap-2">
        {["Grocery", "AI", "Nutrition", "Recommendation"].map((tag, idx) => (
          <span
            key={idx}
            className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ModelInfo;
