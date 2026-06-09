//
import axios from "axios";
import { useState, useEffect } from "react";

import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import ForecastList from "./components/ForecastList";
import Sidebar from "./components/Sidebar";
import CompareWeather from "./components/CompareWeather";

function App() {
  const [compareCity, setCompareCity] = useState(null);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  const [pinnedCities, setPinnedCities] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [loading, setLoading] = useState(false);

  // Load pinned cities when app starts
  // useEffect(() => {
  //   const savedCities = localStorage.getItem("pinnedCities");

  //   if (savedCities) {
  //     setPinnedCities(JSON.parse(savedCities));
  //   }
  // }, []);
  useEffect(() => {
    const savedCities = localStorage.getItem("pinnedCities");

    if (savedCities) {
      const cities = JSON.parse(savedCities);

      setPinnedCities(cities);

      if (cities.length > 0) {
        setWeather(cities[0]);
        setForecast(cities[0].forecast);
      }
    }
  }, []);

  // Save pinned cities whenever they change
  useEffect(() => {
    localStorage.setItem("pinnedCities", JSON.stringify(pinnedCities));
  }, [pinnedCities]);

  const apiKey = "85eb9670862161483765aadf224cf892";

  const fetchWeather = async (city) => {
    setLoading(true);

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`,
      );

      const data = res.data;
      const today = data.list[0];

      const daily = data.list
        .filter((item) => item.dt_txt.includes("12:00:00"))
        .map((day) => ({
          date: new Date(day.dt_txt).toLocaleDateString("en-US", {
            weekday: "short",
          }),
          temp: Math.round(day.main.temp),
          desc: day.weather[0].description,
          icon: day.weather[0].icon,
        }));

      // const cityData = {
      //   city: data.city.name,
      //   temp: today.main.temp,
      //   desc: today.weather[0].description,
      //   humidity: today.main.humidity,
      //   wind: today.wind.speed,
      //   forecast: daily,
      // };
      const cityData = {
        city: data.city.name,
        temp: today.main.temp,
        desc: today.weather[0].description,
        humidity: today.main.humidity,
        wind: today.wind.speed,
        icon: today.weather[0].icon,
        forecast: daily,
      };
      setWeather(cityData);
      setForecast(cityData.forecast);
    } catch (error) {
      alert("City not found!");
    } finally {
      setLoading(false);
    }
  };

  // const pinCity = () => {
  //   if (!weather) return;

  //   const exists = pinnedCities.find((city) => city.city === weather.city);

  //   if (exists) return;

  //   setPinnedCities([...pinnedCities, weather]);
  // };
  const pinCity = () => {
    console.log("Pin clicked");

    if (!weather) return;

    const exists = pinnedCities.find((city) => city.city === weather.city);

    if (exists) return;

    setPinnedCities([...pinnedCities, weather]);
  };

  const handleCitySelect = (cityData) => {
    setWeather(cityData);
    setForecast(cityData.forecast);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Navbar */}

      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-2xl"
            >
              ☰
            </button>

            <h1 className="text-2xl font-bold text-blue-600">
              Weather Forecast
            </h1>
          </div>

          <SearchBox onSearch={fetchWeather} />
        </div>
      </nav>

      {/* Main Layout */}

      <div className="max-w-7xl mx-auto py-10">
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <div className="grid grid-cols-12 gap-6">
              {/* Sidebar */}
              {sidebarOpen && (
                <div className="col-span-2">
                  <Sidebar
                    cities={pinnedCities}
                    onCitySelect={handleCitySelect}
                    setCompareCity={setCompareCity}
                  />
                </div>
              )}

              {/* Weather Card */}
              <div className={sidebarOpen ? "col-span-6" : "col-span-8"}>
                <WeatherCard weather={weather} onPin={pinCity} />
              </div>

              {/* Forecast */}
              <div className="col-span-4">
                <ForecastList forecast={forecast} />
              </div>
            </div>

            {/* Comparison Section */}
            <div className="mt-8">
              <CompareWeather city1={weather} city2={compareCity} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
