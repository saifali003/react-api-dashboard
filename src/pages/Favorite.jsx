import { useSelector } from "react-redux";
import FavoriteCard from "../components/FavoriteCard";
export default function Favorite() {
  const { favorites } = useSelector((state) => state.favorite);
  const query = useSelector((state) => state.search.query);
  const filterFavorite = favorites.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Favorites</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {filterFavorite.map((item) => (
          <FavoriteCard
            key={item.id}
            id={item.id}
            name={item.name}
            image={item.image}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
}