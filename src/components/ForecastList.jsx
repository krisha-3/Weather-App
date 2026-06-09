const ForecastList = ({ forecast }) => {
  if (!forecast.length) return null;

  return (
    <div className="lg:col-span-2 bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl shadow-xl p-8">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 my-6">
        {forecast.map((day, index) => (
          <div
            key={index}
            className="bg-[#f5f5f5] shadow-sm py-4 px-5 rounded-lg text-center text-black"
          >
            <p className="font-semibold">{day.date}</p>
            <img
              src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
              alt="icon"
              className="mx-auto"
            />
            <p>{day.temp}°C</p>
            <p className="capitalize">{day.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastList;
