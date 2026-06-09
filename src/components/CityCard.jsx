import { getWeatherImage } from "./WeatherUtils";

const CityCard = ({ city, onClick, onCompare }) => {
  const weatherImage = getWeatherImage(city.desc);

  return (
    <div
      onClick={onClick}
      className="cursor-pointer bg-white/20 backdrop-blur-md border border-white/30 rounded-xl p-4 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg">
            {city.city}
          </h3>

          <p className="text-blue-500 font-bold text-xl">
            {Math.round(city.temp)}°C
          </p>
        </div>

        <img
          src={getWeatherImage(city.desc)}
          alt={city.desc}
          className="w-10 h-10"
        />
      </div>

      <div className="mt-3 flex justify-end">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onCompare();
          }}
          className="text-xs bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition"
        >
          Compare
        </button>
      </div>
    </div>
  );
};

export default CityCard;