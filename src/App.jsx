import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Crypto from "./pages/Crypto";
import Weather from "./pages/Weather";
import Users from "./pages/Users";
import Favorite from "./pages/Favorite";
import Footer from "./components/Footer";
export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/crypto" element={<Crypto />} />
          <Route path="/users" element={<Users />} />
          <Route path="/favorite" element={<Favorite />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}