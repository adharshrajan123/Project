import { useEffect, useState } from "react";

export default function WeatherAlert() {
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    setAlert({ message: "High risk of fungal disease due to humidity." });
  }, []);

  return (
    <div className="bg-yellow-100 p-4 rounded-lg mt-4">
      {alert ? (
        <p><b>Weather Alert:</b> {alert.message}</p>
      ) : (
        <p>Loading weather-based risk...</p>
      )}
    </div>
  );
}
