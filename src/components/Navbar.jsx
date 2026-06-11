
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  User,
  ShoppingBag,
  Receipt,
  Coins,
  Image,
  LogOut,
  Upload,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

export default function Navbar() {

  const [coins, setCoins] = useState(0);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  const location = useLocation();

  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;
  useEffect(() => {
  fetchProfile();
}, []);

const fetchProfile = async () => {
  try {
    const token =
      localStorage.getItem("token");

    if (!token) return;

    const { data } = await api.get(
      "/auth/profile",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setCoins(data.coins);

  } catch (error) {
    console.log(error);
  }
};

  const links = [
    {
      name: "Home",
      path: "/",
      icon: Home,
    },
     {
    name: "Upload",
    path: "/upload",
    icon: Upload,
  },
  {
  name: "My Uploads",
  path: "/my-uploads",
  icon: Image,
},
    {
      name: "Purchases",
      path: "/purchases",
      icon: ShoppingBag,
    },
    {
      name: "Transactions",
      path: "/transactions",
      icon: Receipt,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: User,
    },
  ];

  return (
<nav className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 bg-black-40">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-white"
        >
          Media
          <span className="text-violet-500">
            Vault
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-2">

          {links.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
                  location.pathname === link.path
                    ? "bg-violet-600 text-white"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
        <div className="flex items-center gap-4">

          {isLoggedIn ? (
            <>
              <div className="hidden sm:flex items-center gap-2 bg-zinc-900 px-4 py-2 rounded-xl">
                <Coins
                  size={18}
                  className="text-yellow-500"
                />
                <span className="text-white">{coins}</span>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-500/10 text-red-400 px-4 py-2 rounded-xl hover:bg-red-500/20 transition"
              >
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-zinc-300 hover:text-white transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white transition"
              >
                Register
              </Link>
            </>
          )}

        </div>



        </div>
      </div>
    </nav>
  );
}