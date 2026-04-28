import { useSelector } from "react-redux";
import CryptoCard from "../components/CryptoCard";
export default function Crypto() {
  const { crypto } = useSelector((state) => state.crypto);
  const query = useSelector((state) => state.search.query);
  const filterCrypto = (crypto || []).filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Crypto</h1>
      <CryptoCard crypto={filterCrypto} />
    </div>
  );
}