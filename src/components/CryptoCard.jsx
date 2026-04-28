import { useDispatch } from "react-redux";
import { addToFavorite } from "../feature/favoriteSlice";
export default function CryptoCard({ crypto }) {
  const dispatch = useDispatch();
  if (!crypto || crypto.length === 0) {
    return <p className="text-gray-500">No Data</p>;
  }
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {crypto.map((item) => (
        <div
          key={item.id}
          className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center gap-2"
        >
          <img className="w-12" src={item.image} alt={item.name} />
          <h1 className="font-bold">{item.name}</h1>
          <p className="text-gray-500">${item.current_price}</p>
          <button
            className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1 rounded-lg"
            onClick={() =>
              dispatch(
                addToFavorite({
                  id: item.id,
                  name: item.name,
                  image: item.image,
                  price: item.current_price,
                }))}> Favorite</button>
        </div>
      ))}
    </div>
  );
}