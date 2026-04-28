import { useDispatch } from "react-redux";
import { removeFromFavorite } from "../feature/favoriteSlice";
export default function FavoriteCard({ id, name, image, price }) {
  const dispatch = useDispatch();
  return (
    <div className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center gap-2">
      <img src={image} alt={name} className="w-16 rounded-full" />
      <h2 className="font-semibold">{name}</h2>
      {price && <p className="text-gray-500">${price}</p>}
      <button
        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
        onClick={() => dispatch(removeFromFavorite(id))}>
        Remove
      </button>
    </div>
  );
}