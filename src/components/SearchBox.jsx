import { useState } from "react";

const SearchBox = ({ onSearch }) => {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    if (city.trim() === "") return;
    onSearch(city);
  };

  return (
    <div className="flex items-center gap-3">
      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="w-72 px-4 py-1 bg-white rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={handleSearch}
        className="px-5 py-1 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBox;
