import { useSelector } from "react-redux";
import UsersCard from "../components/UsersCard";
export default function Users() {
  const { users } = useSelector((state) => state.users);
  const query = useSelector((state) => state.search.query);
  const filterUsers = users.filter((item) =>
    item.name.first.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      <UsersCard users={filterUsers} />
    </div>
  );
}