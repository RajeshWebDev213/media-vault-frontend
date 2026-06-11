import {
  Coins,
  Lock,
  ImageIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";




export default function Home() {
  const [mediaData, setMediaData] = useState([]);

useEffect(() => {
  const fetchMedia = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const { data } = await api.get(
        "/media",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMediaData(data);
    } catch (error) {
      console.log(error);
    }
  };

  fetchMedia();
}, []);

const unlockMedia = async (id) => {
  try {
    const token = localStorage.getItem("token");

    await api.post(
      `/purchase/${id}/unlock`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    window.location.reload();

  } catch (error) {
    console.log(error);
  }
};


const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-zinc-950 text-white">

   
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        <div className="bg-gradient-to-r from-violet-600/20 to-blue-600/20 border border-white/10 rounded-3xl p-8">
<h2 className="text-5xl font-bold max-w-2xl leading-tight">
  Discover Exclusive
  <span className="text-violet-500">
    Premium Media
  </span>
</h2>

<p className="text-zinc-400 mt-5 text-lg">
  Unlock high-quality content using your coin balance.
</p>

        </div>
      </section>

      {/* Section Title */}
      <section className="max-w-7xl mx-auto px-6">

        <div className="flex items-center gap-2 mb-8">
          <ImageIcon size={22} />
          <h3 className="text-2xl font-semibold">
            Available Media
          </h3>
        </div>

        {/* Media Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pb-10">

          {mediaData.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden hover:border-violet-500 transition"
            >

              <div className="relative">
<img
  src={`http://localhost:5000/uploads/${item.original_url.split("\\").pop()}`}
  alt={item.title}
  className={`w-full h-56 object-cover ${
    !item.isUnlocked ? "blur-md" : ""
  }`}
/>
                <div className="absolute inset-0 bg-black/30" />
              </div>

              <div className="p-5">

                <h4 className="font-semibold text-lg">
                  {item.title}
                </h4>

                <div className="flex items-center justify-between mt-5">
<div className="mt-5">
  <div className="flex items-center gap-2 text-yellow-400 mb-4">
    <Coins size={18} />
    <span>{item.unlocked_price}</span>
  </div>

  {item.isUnlocked ? (
    <div className="grid grid-cols-2 gap-3">
      <button
        disabled
        className="bg-green-600 py-2 rounded-xl font-medium"
      >
        Unlocked
      </button>

      <button
        onClick={() => navigate(`/media/${item.id}`)}
        className="border border-zinc-700 py-2 rounded-xl hover:bg-zinc-800 transition"
      >
        View Details
      </button>
    </div>
  ) : (
    <button
      onClick={() => unlockMedia(item.id)}
      className="w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 py-2 rounded-xl transition"
    >
      <Lock size={16} />
      Unlock
    </button>
  )}
</div>
                </div>

              </div>

            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

