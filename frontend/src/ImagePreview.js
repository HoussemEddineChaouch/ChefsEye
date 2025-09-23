import React from "react";

// Image Preview Component to show selected image
const ImagePreview = ({ file }) => {
  if (!file) return null; // Add this check to prevent errors if file is null

  return (
    <div className="preview w-full max-w-md mx-auto">
      <img
        src={URL.createObjectURL(file)} // Should now only be called if file is valid
        alt="Preview"
        className="max-w-full h-auto rounded-lg shadow-lg"
      />
    </div>
  );
};

export default ImagePreview;
