import { useSelector } from "react-redux";
import WeatherCard from "../components/WeatherCard";
export default function Weather() {
  const { weather } = useSelector((state) => state.weather);
  const { query } = useSelector((state) => state.search);
  const showWeather =
    weather && (query === "" || "weather".includes(query.toLowerCase()));
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Weather</h1>
      {showWeather ? (
        <WeatherCard weather={weather} />
      ) : (
        <p className="text-gray-500">No Data</p>
      )}
    </div>
  );
}