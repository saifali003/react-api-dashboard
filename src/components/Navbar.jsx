import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setSearch } from "../feature/searchSlice";
export default function Navbar() {
  const dispatch = useDispatch();
  const query = useSelector((state) => state.search.query);
  const favorites = useSelector((state) => state.favorite.favorites);
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4 py-3 gap-3">
        <h1 className="text-xl font-bold text-blue-600">
          Api Explorer Dashboard
        </h1>
        <input
          className="w-full md:w-1/3 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => dispatch(setSearch(e.target.value))}
        />

        <div className="flex gap-4 text-sm font-medium">
          <Link className="hover:text-blue-500" to="/">Home</Link>
          <Link className="hover:text-blue-500" to="/weather">Weather</Link>
          <Link className="hover:text-blue-500" to="/crypto">Crypto</Link>
          <Link className="hover:text-blue-500" to="/users">Users</Link>
          <Link className="hover:text-blue-500" to="/favorite">
            ❤️ Favorite ({favorites.length})
          </Link>
        </div>
      </div>
    </nav>
  );
}