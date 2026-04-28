import { useDispatch } from "react-redux";
import { addToFavorite } from "../feature/favoriteSlice";
export default function WeatherCard({ weather }) {
  const dispatch = useDispatch();
  if (!weather) return null;
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center gap-3 w-64">
      <img
        className="w-20"
        src="https://img.icons8.com/color/96/000000/partly-cloudy-day--v1.png"
        alt="weather"
      />
      <p className="font-semibold">Temperature: {weather.temperature}°C</p>
      <p className="text-gray-500">Wind: {weather.windspeed} km/h</p>
      <button
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
        onClick={() =>
          dispatch(
            addToFavorite({
              id: "weather",
              name: "Weather",
              image:"https://img.icons8.com/color/96/000000/partly-cloudy-day--v1.png",
            }))}>Add To Favorite</button>
    </div>
  );
}