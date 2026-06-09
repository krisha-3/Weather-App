import { useState, useEffect } from "react";
import SunWithClouds from "../assets/sun-with-cloud.png";
import Winter from "../assets/winter.png";
import Rain from "../assets/rain.png";
import Summer from "../assets/summer.png";
import humidity from "../assets/humidity.png";
import wind from "../assets/wind.png";
import getWeatherImage from "./WeatherUtils";
import { IoBookmarksSharp } from "react-icons/io5";

const WeatherCard = ({ weather, onPin }) => {
  const [bookmarked, setBookmarked] = useState(false);
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDate(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  // const [weatherImage, setWeatherImage] = useState(SunWithClouds);

  // useEffect(() => {
  //   if (!weather) return;

  //   const desc = weather.desc.toLowerCase();

  //   if (desc.includes("rain")) {
  //     setWeatherImage(Rain);
  //   } else if (desc.includes("snow")) {
  //     setWeatherImage(Winter);
  //   } else if (desc.includes("clear")) {
  //     setWeatherImage(Summer);
  //   } else if (desc.includes("cloud")) {
  //     setWeatherImage(SunWithClouds);
  //   } else {
  //     setWeatherImage(SunWithClouds); // default fallback
  //   }
  // }, [weather]);

  if (!weather) return null;
  const weatherImage = getWeatherImage(weather.desc);

  const formattedTime = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <div className="lg:col-span-3 bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl shadow-xl p-8">
      <div className="mt-4 flex justify-end">
        <button
          onClick={() => {
            setBookmarked(!bookmarked);
            onPin();
          }}
          className="px-4 py-2 bg-blue-500 rounded-lg"
        >
          <IoBookmarksSharp
            className={`text-2xl ${
              bookmarked ? "text-yellow-400" : "text-white"
            }`}
          />
        </button>
      </div>
      <div className="max-w-2xl mx-auto text-center ">
        <h2 className="text-4xl font-semibold capitalize">{weather.city}</h2>
        <h2 className="uppercase">
          {date.toLocaleDateString("en-US", {
            weekday: "long",
          })}{" "}
          {formattedTime}
        </h2>

        <div className="flex justify-center pt-7">
          <img src={weatherImage} alt={weather.desc} className="w-18" />
        </div>

        <h1 className="text-5xl font-light mt-6">{weather.temp}°C</h1>
        <p className="text-md pt-2 italic capitalize">{weather.desc}</p>

        <div className="flex gap-5 items-center mt-10 justify-center">
          <div className=" backdrop-blur-md border border-white/40 p-3 flex items-center justify-center gap-4 rounded-xl shadow-md w-52">
            <div className="w-10">
              <img src={humidity} className="w-full" alt="Humidity" />
            </div>
            <div>
              <p className="font-medium">Humidity</p>
              <p className="font-bold text-blue-500 text-lg">
                {weather.humidity}%
              </p>
            </div>
          </div>

          <div className=" backdrop-blur-md border border-white/40   p-3 flex items-center justify-center gap-4 rounded-xl shadow-lg w-52">
            <div className="w-10">
              <img src={wind} className="w-full" alt="Wind" />
            </div>
            <div>
              <p className="font-medium">Wind</p>
              <p className="font-bold text-blue-500 text-lg">
                {weather.wind} m/s
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
