import {
  User,
  Mail,
  Coins,
} from "lucide-react";
import { useState, useEffect } from "react";
import api from "../services/api";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token =
          localStorage.getItem("token");

        const { data } = await api.get(
          "/api/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProfile();
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen bg-[#F7F4EE] flex items-center justify-center text-[#6B6862] text-sm">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#171717] p-6">
      <div className="max-w-4xl mx-auto">

        <div className="bg-white border border-[#D9D5CC] rounded-[4px] p-8">

          {/* Profile Header */}
          <div className="flex flex-col items-center pb-8 border-b border-[#D9D5CC]">

            <div className="w-20 h-20 rounded-full bg-[#171717] flex items-center justify-center text-2xl font-medium text-white">
              {user.name
                ? user.name.charAt(0).toUpperCase()
                : "U"}
            </div>

            <h1 className="text-xl font-semibold mt-4 text-[#171717]">
              {user.name}
            </h1>

            <p className="text-[#6B6862] mt-1 text-sm">
              {user.email}
            </p>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-4 mt-8">

            <div className="border border-[#D9D5CC] rounded-[4px] p-5">
              <div className="flex items-center gap-2.5 text-[#6B6862] text-sm">
                <User size={16} strokeWidth={1.75} />
                <span>Account Status</span>
              </div>

              <h2 className="text-xl font-medium mt-3 text-[#276749]">
                Active
              </h2>
            </div>

            <div className="border border-[#D9D5CC] rounded-[4px] p-5">
              <div className="flex items-center gap-2.5 text-[#6B6862] text-sm">
                <Mail size={16} strokeWidth={1.75} />
                <span>Email</span>
              </div>

              <h2 className="text-sm mt-3 break-all text-[#171717]">
                {user.email}
              </h2>
            </div>

            <div className="border border-[#D9D5CC] rounded-[4px] p-5">
              <div className="flex items-center gap-2.5 text-[#6B6862] text-sm">
                <Coins
                  size={16}
                  strokeWidth={1.75}
                  className="text-[#7A263A]"
                />
                <span>Available Coins</span>
              </div>

              <h2 className="text-xl font-medium mt-3 text-[#7A263A]">
                {user.coins}
              </h2>
            </div>

          </div>

          {/* User Info */}
          <div className="mt-6 border border-[#D9D5CC] rounded-[4px] p-6">
            <h2 className="text-base font-medium mb-4 text-[#171717]">
              User Information
            </h2>

            <div className="space-y-2.5 text-sm">
              <p>
                <span className="text-[#6B6862]">
                  Name:
                </span>{" "}
                <span className="text-[#171717]">{user.name}</span>
              </p>

              <p>
                <span className="text-[#6B6862]">
                  Email:
                </span>{" "}
                <span className="text-[#171717]">{user.email}</span>
              </p>

              <p>
                <span className="text-[#6B6862]">
                  Coins:
                </span>{" "}
                <span className="text-[#171717]">{user.coins}</span>
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}