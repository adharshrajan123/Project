import { useLocation } from "react-router-dom";

export default function PredictionPage() {
  const { state } = useLocation();

  if (!state) return <p>No prediction available.</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Prediction Result</h2>
      <div className="bg-gray-100 p-4 rounded-lg shadow">
        <p><b>Disease:</b> {state.disease}</p>
        <p><b>Confidence:</b> {state.confidence}%</p>
        <p><b>Severity:</b> {state.severity}</p>
        <p><b>Sustainability:</b> {state.sustainability}</p>
      </div>

      <h3 className="mt-4 font-bold">Treatment Suggestions</h3>
      <ul className="list-disc ml-6">
        {state.suggestions.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

      <div className="mt-6">
        <button className="bg-green-500 text-white px-3 py-2 rounded-lg mr-2">
          👍 Correct
        </button>
        <button className="bg-red-500 text-white px-3 py-2 rounded-lg">
          👎 Wrong
        </button>
      </div>
    </div>
  );
}
