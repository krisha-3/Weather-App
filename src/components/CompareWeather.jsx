const CompareWeather = ({ city1, city2 }) => {
  if (!city1 || !city2) return null;

  let summary = "";

  if (city1.temp > city2.temp) {
    summary += `${city1.city} is hotter than ${city2.city}. `;
  } else if (city1.temp < city2.temp) {
    summary += `${city2.city} is hotter than ${city1.city}. `;
  } else {
    summary += `${city1.city} and ${city2.city} have the same temperature. `;
  }

  if (city1.humidity > city2.humidity) {
    summary += `${city1.city} is more humid. `;
  } else if (city1.humidity < city2.humidity) {
    summary += `${city2.city} is more humid. `;
  }

  if (city1.wind > city2.wind) {
    summary += `${city1.city} is windier.`;
  } else if (city1.wind < city2.wind) {
    summary += `${city2.city} is windier.`;
  }

  return (
    <div className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl p-8 shadow-xl mt-8">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Weather Comparison
      </h2>

      <div className="grid grid-cols-3 text-center gap-4">
        <div></div>

        <div className="font-bold text-lg">{city1.city}</div>

        <div className="font-bold text-lg">{city2.city}</div>

        <div className="font-semibold">🌡️ Temperature</div>
        <div>{city1.temp}°C</div>
        <div>{city2.temp}°C</div>

        <div className="font-semibold">💧 Humidity</div>
        <div>{city1.humidity}%</div>
        <div>{city2.humidity}%</div>

        <div className="font-semibold">💨 Wind</div>
        <div>{city1.wind} m/s</div>
        <div>{city2.wind} m/s</div>

        <div className="font-semibold">☁️ Condition</div>
        <div className="capitalize">{city1.desc}</div>
        <div className="capitalize">{city2.desc}</div>
      </div>

      {/* Weather Insight */}
      <div className="mt-8 p-5 bg-blue-50 border border-blue-200 rounded-2xl">
        <h3 className="text-lg font-semibold text-blue-700 mb-2">
          Weather Insight
        </h3>

        <p className="text-gray-700">{summary}</p>
      </div>
    </div>
  );
};

export default CompareWeather;
