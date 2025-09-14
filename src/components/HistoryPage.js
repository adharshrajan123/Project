export default function HistoryPage() {
  const history = [
    { id: 1, crop: "Tomato", disease: "Late Blight", date: "2025-09-01" },
    { id: 2, crop: "Potato", disease: "Healthy", date: "2025-09-05" },
  ];

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Prediction History</h2>
      <ul>
        {history.map((h) => (
          <li key={h.id} className="p-2 border-b">
            <b>{h.crop}</b> → {h.disease} ({h.date})
          </li>
        ))}
      </ul>
    </div>
  );
}
