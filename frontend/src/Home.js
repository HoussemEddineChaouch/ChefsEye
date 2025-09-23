import React, { useState } from "react";
import axios from "axios";
import Form from "./Form";
import ImagePreview from "./ImagePreview";
import RecommendationCard from "./RecommendationCard";

function HomePage() {
  const [file, setFile] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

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
      <div className="flex flex-wrap items-center justify-center space-x-8 mt-8">
        <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/3">
          <Form
            file={file}
            setFile={setFile}
            loading={loading}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />
        </div>
        <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/3">
          <ImagePreview file={file} />
        </div>
      </div>

      {error && (
        <div className="error text-center text-red-600 mt-6">{error}</div>
      )}

      {recommendations.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold text-center text-green-800 mb-6">
            Top Recommendations
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            {recommendations.map((item) => (
              <RecommendationCard key={item.image_path} item={item} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export default HomePage;
