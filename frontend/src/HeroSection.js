import React, { useState } from "react";
import SearchForm from "./SearchForm";
import Card from "./Card";
import axios from "axios";

function HeroSection() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recommendations, setRecommendations] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        "http://localhost:5000/recommend",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setRecommendations(response.data.recommendations || []);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to get recommendations");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setRecommendations([]);
    setError(null);
  };

  return (
    <>
      <SearchForm
        file={file}
        setFile={setFile}
        loading={loading}
        onSubmit={handleSubmit}
        onReset={handleReset}
      />

      {error && (
        <div className="text-red-500 text-center my-4">Error: {error}</div>
      )}

      <div className="flex items-center justify-center gap-4 font-poppins mt-8  mb-16">
        {recommendations.length > 0 ? (
          recommendations.map(({ image_path, position, similarity }) => (
            <Card
              key={position}
              img={image_path}
              postion={position}
              similarity={similarity}
            />
          ))
        ) : (
          <p className="text-gray-500">
            No recommendations yet. Upload an image to find similar dishes!
          </p>
        )}
      </div>
    </>
  );
}

export default HeroSection;
