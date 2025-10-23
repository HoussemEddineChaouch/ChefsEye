import React, { useRef, useState } from "react";

function SearchForm({ file, setFile, loading, onSubmit, onReset }) {
  const [image, setImage] = useState(null);
  const inputRef = useRef(null);

  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setImage(URL.createObjectURL(selectedFile));
    }
  };

  const handleReset = () => {
    setImage(null);
    setFile(null);
    if (inputRef.current) {
      inputRef.current.value = null;
    }
    onReset();
  };

  return (
    <div className="font-poppins flex flex-col gap-8 items-center justify-center mt-10 px-4 text-center">
      <div className="text-gray-900">
        <h1 className="font-bold text-[28px] md:text-[32px]">
          Start Your Food Discovery
        </h1>
        <p className="text-gray-600 mt-1">
          Upload an image to find visually similar dishes you might love!
        </p>
      </div>

      <form
        onSubmit={onSubmit}
        className="flex flex-col sm:flex-row items-center gap-4"
      >
        {image && (
          <img
            src={image}
            alt="food-item"
            className="w-11 h-11 border border-gray-900 object-cover shadow-sm"
          />
        )}

        <input
          ref={inputRef}
          onChange={handleImageChange}
          type="file"
          accept="image/*"
          className="block w-full sm:w-auto text-sm text-gray-900 border border-gray-300 cursor-pointer bg-gray-50 focus:outline-none file:mr-4 file:py-3 file:px-4 file:border-0 file:text-sm file:font-semibold file:bg-gray-900 file:text-white hover:file:bg-gray-800"
        />

        <button
          type="submit"
          disabled={loading || !file}
          className="py-3 px-5 bg-gray-900 text-white hover:bg-gray-700 hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Finding..." : "Find Similar"}
        </button>

        <button
          type="button"
          onClick={handleReset}
          disabled={loading}
          className="py-3 px-5 border border-gray-900 text-gray-900 hover:bg-gray-200 hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Reset Image
        </button>
      </form>
    </div>
  );
}

export default SearchForm;
