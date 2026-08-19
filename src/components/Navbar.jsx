import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  User,
  ShoppingBag,
  Receipt,
  Coins,
  Image,
  LogOut,
  Upload,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import api from "../services/api";

export default function Navbar() {
  const [coins, setCoins] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const { data } = await api.get("/api/auth/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCoins(data.coins);
    } catch (error) {
      console.log(error);
    }
  };

  const links = [
    { name: "Home", path: "/", icon: Home },
    { name: "Upload", path: "/upload", icon: Upload },
    { name: "My Uploads", path: "/my-uploads", icon: Image },
    { name: "Purchases", path: "/purchases", icon: ShoppingBag },
    { name: "Transactions", path: "/transactions", icon: Receipt },
    { name: "Profile", path: "/profile", icon: User },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-[#D9D5CC] bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-lg font-semibold tracking-tight text-[#171717]"
        >
          Media<span className="text-[#7A263A]">Vault</span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const Icon = link.icon;
            const active = location.pathname === link.path;

            return (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center gap-2 px-3 py-2 text-sm rounded-[4px] transition-colors ${
                  active
                    ? "text-[#171717] font-medium border-b-2 border-[#7A263A]"
                    : "text-[#6B6862] hover:text-[#171717] hover:bg-white"
                }`}
              >
                <Icon size={16} strokeWidth={1.75} />
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Right Side (desktop) */}
        <div className="hidden md:flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <div className="flex items-center gap-2 bg-white border border-[#D9D5CC] px-3 py-1.5 rounded-[4px]">
                <Coins size={16} strokeWidth={1.75} className="text-[#7A263A]" />
                <span className="text-sm font-medium text-[#171717]">{coins}</span>
              </div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm px-3 py-2 rounded-[4px] text-[#6B6862] hover:text-[#B42318] hover:bg-white transition-colors"
              >
                <LogOut size={16} strokeWidth={1.75} />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-3 py-2 text-sm rounded-[4px] text-[#6B6862] hover:text-[#171717] transition-colors"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-4 py-2 text-sm font-medium rounded-[4px] bg-[#171717] hover:bg-[#30302E] text-white transition-colors"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile: coin count + menu button */}
        <div className="flex md:hidden items-center gap-2">
          {isLoggedIn && (
            <div className="flex items-center gap-1.5 bg-white border border-[#D9D5CC] px-2.5 py-1.5 rounded-[4px]">
              <Coins size={14} strokeWidth={1.75} className="text-[#7A263A]" />
              <span className="text-sm font-medium text-[#171717]">{coins}</span>
            </div>
          )}

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex items-center justify-center w-9 h-9 rounded-[4px] border border-[#D9D5CC] text-[#171717] hover:bg-white transition-colors"
          >
            {mobileOpen ? (
              <X size={18} strokeWidth={1.75} />
            ) : (
              <Menu size={18} strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-200 ease-in-out border-t ${
          mobileOpen ? "max-h-[28rem] border-[#D9D5CC]" : "max-h-0 border-transparent"
        }`}
      >
        <div className="bg-[#F7F4EE] px-6 py-3 flex flex-col gap-1">
          {links.map((link) => {
            const Icon = link.icon;
            const active = location.pathname === link.path;

            return (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center gap-3 px-3 py-2.5 text-sm rounded-[4px] transition-colors ${
                  active
                    ? "text-[#171717] font-medium bg-white border border-[#D9D5CC]"
                    : "text-[#6B6862] hover:text-[#171717] hover:bg-white"
                }`}
              >
                <Icon size={16} strokeWidth={1.75} />
                {link.name}
              </Link>
            );
          })}

          <div className="h-px bg-[#D9D5CC] my-2" />

          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-3 py-2.5 text-sm rounded-[4px] text-[#6B6862] hover:text-[#B42318] hover:bg-white transition-colors"
            >
              <LogOut size={16} strokeWidth={1.75} />
              Logout
            </button>
          ) : (
            <div className="flex flex-col gap-2 pt-1">
              <Link
                to="/login"
                className="px-4 py-2.5 text-sm text-center rounded-[4px] border border-[#C9C5BC] text-[#171717] hover:bg-[#F0EDE6] transition-colors"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-4 py-2.5 text-sm text-center font-medium rounded-[4px] bg-[#171717] hover:bg-[#30302E] text-white transition-colors"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}