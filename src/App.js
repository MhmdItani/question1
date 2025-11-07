import React, { useState } from "react";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const data = ["coderbyte", "mhmditani", "frontend"];

  const highlighttext = (text) => {
    if (!searchTerm) return text;

    const regex = new RegExp(`(${searchTerm})`, "gi");

    return text.split(regex).map((part, index) =>
      regex.test(part) ? (
        <span key={index} style={{ backgroundColor: "yellow" }}>
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  const filteredData = data.filter((item) =>
    item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "30px" }}>
      <h2>Search and highlight</h2>

      <input
        type="text"
        placeholder="search text here.."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: "10px", width: "300px" }}
      />

      <ul>
        {filteredData.map((item, index) => (
          <li key={index}>{highlighttext(item)}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
