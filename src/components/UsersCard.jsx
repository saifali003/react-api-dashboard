import { useDispatch } from "react-redux";
import { addToFavorite } from "../feature/favoriteSlice";
export default function UsersCard({ users }) {
  const dispatch = useDispatch();
  if (!users || users.length === 0) {
    return <p className="text-gray-500">No Users</p>;
  }
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {users.map((item) => (
        <div
          key={item.login.uuid}
          className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center gap-2">
          <img className="rounded-full" src={item.picture.medium} />
          <h2 className="font-semibold">{item.name.first} {item.name.last}</h2>
          <p className="text-gray-500 text-sm">{item.email}</p>
          <button
            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg"
            onClick={() =>
              dispatch(
                addToFavorite({
                  id: item.login.uuid,
                  name: item.name.first,
                  image: item.picture.medium,
                }))}>Favorite</button>
        </div>
      ))}
    </div>
  );
}