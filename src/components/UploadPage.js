import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UploadPage() {
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    setImage(URL.createObjectURL(e.target.files[0]));
  };

  const handleAnalyze = () => {
    // later: call backend API
    navigate("/prediction", {
      state: {
        disease: "Tomato Early Blight",
        confidence: 92,
        severity: "Moderate",
        sustainability: "Eco-friendly remedies available",
        suggestions: [
          "Use copper-based fungicide",
          "Rotate crops",
          "Remove infected leaves",
        ],
      },
    });
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-3">Upload Crop Image</h2>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      {image && (
        <div className="mt-4">
          <img src={image} alt="preview" className="rounded-lg max-h-64" />
          <button
            onClick={handleAnalyze}
            className="mt-3 bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            Analyze Disease
          </button>
        </div>
      )}
    </div>
  );
}
