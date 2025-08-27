import React, { useEffect, useState } from "react";


const apiKey = "IVWQCERV04Q8F1VAEVFB523VAEVFB";
const allowedMetals = ["gold", "silver", "platinum", "copper", "lead"];

export default function MetalPrices() {
  const [metals, setMetals] = useState({});
  const [metalTimestamp, setMetalTimestamp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedMetal, setSelectedMetal] = useState("gold");
  useEffect(() => {
    fetchMetalPrices();
  }, []);
  const fetchMetalPrices = async () => {
    try {
      const response = await fetch(
        `https://api.metals.dev/v1/latest?api_key=${apiKey}&currency=INR`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      console.log("API Response:", data);

      // Filter only required metals
      const filteredMetals = {};
      allowedMetals.forEach((metal) => {
        filteredMetals[metal] = data.metals[metal] || null;
      });

      setMetals(filteredMetals);
      setMetalTimestamp(data.timestamps.metal);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <h2>Loading metal prices...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  const formattedMetalTimestamp = new Date(metalTimestamp).toLocaleString();

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Live Metal Prices (INR)</h1>
      <p>
        <b>Last Updated:</b> {formattedMetalTimestamp}
      </p>
      <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        {allowedMetals.map((metal) => (
          <button
            key={metal}
            onClick={() => setSelectedMetal(metal)}
            style={{
              padding: "10px 15px",
              cursor: "pointer",
              borderRadius: "8px",
              border:
                selectedMetal === metal ? "2px solid blue" : "1px solid #ccc",
              backgroundColor: selectedMetal === metal ? "#e0f0ff" : "#f9f9f9",
              fontWeight: selectedMetal === metal ? "bold" : "normal",
            }}
          >
            {metal.charAt(0).toUpperCase() + metal.slice(1)}
          </button>
        ))}
      </div>
      <div
        style={{
          padding: "15px",
          border: "1px solid #ddd",
          borderRadius: "10px",
          backgroundColor: "#fefefe",
          width: "300px",
        }}
      >
        <h2>
          {selectedMetal.charAt(0).toUpperCase() + selectedMetal.slice(1)} Price
        </h2>
        <p>
          <b>Price:</b>{" "}
          {metals[selectedMetal]
            ? `₹${metals[selectedMetal].toLocaleString()}`
            : "Not Available"}
        </p>
        <p>
          <b>Updated At:</b> {formattedMetalTimestamp}
        </p>
      </div>
    </div>
  );
}
