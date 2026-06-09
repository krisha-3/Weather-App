import SunWithClouds from "../assets/sun-with-cloud.png";
import Winter from "../assets/winter.png";
import Rain from "../assets/rain.png";
import Summer from "../assets/summer.png";

export const getWeatherImage = (desc) => {
  const weatherDesc = desc.toLowerCase();

  if (weatherDesc.includes("rain")) {
    return Rain;
  }

  if (weatherDesc.includes("snow")) {
    return Winter;
  }

  if (weatherDesc.includes("clear")) {
    return Summer;
  }

  if (weatherDesc.includes("cloud")) {
    return SunWithClouds;
  }

  return SunWithClouds;
};

export default getWeatherImage;