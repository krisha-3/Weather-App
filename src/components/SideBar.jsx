import CityCard from "./CityCard";

const Sidebar = ({ cities, onCitySelect, setCompareCity }) => {
  return (
    <div className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl shadow-xl p-4">
      <h2 className="text-xl font-bold mb-4 text-center">Pinned Cities</h2>

      {cities.length === 0 ? (
        <p className="text-center text-gray-500">No pinned cities</p>
      ) : (
        <div className="flex flex-col gap-3">
          {cities.map((city, index) => (
            // <CityCard
            //   key={index}
            //   city={city}
            //   onClick={() => onCitySelect(city)}
            // />
            <CityCard
              key={index}
              city={city}
              onClick={() => onCitySelect(city)}
              onCompare={() => setCompareCity(city)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Sidebar;
