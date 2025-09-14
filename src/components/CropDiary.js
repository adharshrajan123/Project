import { useState } from "react";

export default function CropDiary() {
  const [entries, setEntries] = useState([]);
  const [note, setNote] = useState("");

  const addEntry = () => {
    setEntries([...entries, { text: note, date: new Date().toLocaleDateString() }]);
    setNote("");
  };

  return (
    <div>
      <h2 className="text-xl font-bold">Crop Diary</h2>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Add daily observation..."
        className="w-full p-2 border rounded-lg mt-2"
      />
      <button
        onClick={addEntry}
        className="mt-2 bg-green-600 text-white px-4 py-2 rounded-lg"
      >
        Add Entry
      </button>

      <ul className="mt-4">
        {entries.map((e, i) => (
          <li key={i} className="border-b p-2">
            <b>{e.date}:</b> {e.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
