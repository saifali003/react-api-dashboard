import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchWeather } from "../feature/weatherSlice";
import { fetchCrypto } from "../feature/cryptoSlice";
import { fetchUsers } from "../feature/usersSlice";
import WeatherCard from "../components/WeatherCard";
import UsersCard from "../components/UsersCard";
import CryptoCard from "../components/CryptoCard";
export default function Home() {
  const dispatch = useDispatch();
  const { weather } = useSelector((state) => state.weather);
  const { crypto } = useSelector((state) => state.crypto);
  const { users } = useSelector((state) => state.users);
  const query = useSelector((state) => state.search.query);
  useEffect(() => {
    dispatch(fetchWeather());
    dispatch(fetchCrypto());
    dispatch(fetchUsers());
  }, [dispatch]);
  const filterCrypto = crypto.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );
  const filterUsers = users.filter((item) =>
    item.name.first.toLowerCase().includes(query.toLowerCase())
  );
  const showWeather =
    weather && (query === "" || "weather".includes(query.toLowerCase()));
  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-2xl font-bold mb-4">Weather</h1>
        {showWeather && <WeatherCard weather={weather} />}
      </section>
      <section>
        <h1 className="text-2xl font-bold mb-4">Users</h1>
        <UsersCard users={filterUsers} />
      </section>
      <section>
        <h1 className="text-2xl font-bold mb-4">Crypto</h1>
        <CryptoCard crypto={filterCrypto} />
      </section>
    </div>
  );
}