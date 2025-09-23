import React, { useRef } from "react";

const Form = ({ file, setFile, loading, onSubmit, onReset }) => {
  const fileInputRef = useRef();

  const handleFileChange = (e) => {
    const newFile = e.target.files[0];
    if (newFile) setFile(newFile);
  };

  const handleResetClick = () => {
    setFile(null);
    fileInputRef.current.value = null; // Manually clear input
    onReset(); // Reset other state
  };

  return (
    <form
      onSubmit={onSubmit}
      className="w-full h-96 p-4 bg-white rounded-lg shadow-md mb-6"
    >
      <div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          disabled={loading}
          className="block w-full mb-4 p-2 border border-gray-300 rounded-md"
        />
        {/* ...info text... */}
        <div className="flex justify-between gap-4">
          <button
            type="submit"
            disabled={!file || loading}
            className={`${
              !file ? " bg-gray-300" : "bg-green-700"
            } w-full py-2 text-white rounded-md transition`}
          >
            {loading ? "Processing..." : "Get Recommendations"}
          </button>
          <button
            type="button"
            className="w-full py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition"
            onClick={handleResetClick}
            disabled={loading}
          >
            Reset
          </button>
        </div>
      </div>
    </form>
  );
};

export default Form;
