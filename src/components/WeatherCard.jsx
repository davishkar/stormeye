import React from "react";

const WeatherCard = ({ weather }) => {
  if (!weather) {
    return null;
  }

  const { name, sys, main, weather: weatherDetails, wind } = weather;

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl m-5 p-5 bg-opacity-20 backdrop-filter backdrop-blur-lg border border-opacity-30">
      <div className="md:flex">
        <div className="md:flex-shrink-0">
          <img
            className="h-24 w-24 md:h-32 md:w-32 mx-auto"
            src={`http://openweathermap.org/img/wn/${weatherDetails[0].icon}@2x.png`}
            alt={weatherDetails[0].description}
          />
        </div>
        <div className="p-8">
          <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
            {name}, {sys.country}
          </div>
          <p className="block mt-1 text-lg leading-tight font-medium text-black">
            {main.temp}°C
          </p>
          <p className="mt-2 text-gray-500">{weatherDetails[0].description}</p>
          <div className="mt-4">
            <p className="text-gray-600">
              <span className="font-semibold">Feels like:</span> {main.feels_like}°C
            </p>
            <p className="text-gray-600">
              <span className="font-semibold">Humidity:</span> {main.humidity}%
            </p>
            <p className="text-gray-600">
              <span className="font-semibold">Wind speed:</span> {wind.speed} m/s
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;