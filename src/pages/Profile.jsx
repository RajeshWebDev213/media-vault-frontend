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
          "/auth/profile",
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
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-white">
        Loading Profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-4xl mx-auto">

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

          {/* Profile Header */}
          <div className="flex flex-col items-center">

            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 flex items-center justify-center text-3xl font-bold">
              {user.name
                ? user.name.charAt(0).toUpperCase()
                : "U"}
            </div>

            <h1 className="text-3xl font-bold mt-4">
              {user.name}
            </h1>

            <p className="text-zinc-400 mt-2">
              {user.email}
            </p>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-5 mt-10">

            <div className="bg-zinc-800 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <User size={20} />
                <span>Account Status</span>
              </div>

              <h2 className="text-2xl font-bold mt-4 text-green-400">
                Active
              </h2>
            </div>

            <div className="bg-zinc-800 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <Mail size={20} />
                <span>Email</span>
              </div>

              <h2 className="text-sm mt-4 break-all">
                {user.email}
              </h2>
            </div>

            <div className="bg-zinc-800 rounded-2xl p-5">
              <div className="flex items-center gap-3">
                <Coins
                  size={20}
                  className="text-yellow-400"
                />
                <span>Available Coins</span>
              </div>

              <h2 className="text-3xl font-bold mt-4 text-yellow-400">
                {user.coins}
              </h2>
            </div>

          </div>

          {/* User Info */}
          <div className="mt-8 bg-zinc-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4">
              User Information
            </h2>

            <div className="space-y-3">
              <p>
                <span className="text-zinc-400">
                  Name:
                </span>{" "}
                {user.name}
              </p>

              <p>
                <span className="text-zinc-400">
                  Email:
                </span>{" "}
                {user.email}
              </p>

              <p>
                <span className="text-zinc-400">
                  Coins:
                </span>{" "}
                {user.coins}
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}