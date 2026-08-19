import {
  Coins,
  Lock,
  ImageIcon,
  Check,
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
          "/api/media",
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
        `/api/purchase/${id}/unlock`,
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
    <div className="min-h-screen bg-[#F7F4EE] text-[#171717]">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-14">

        <div className="border border-[#D9D5CC] rounded-[4px] p-8 md:p-10 bg-white">
          <h2 className="text-3xl md:text-4xl font-semibold max-w-2xl leading-tight text-[#171717]">
            Discover exclusive premium media
          </h2>

          <p className="text-[#6B6862] mt-4 text-base max-w-xl">
            Unlock high-quality content using your coin balance.
          </p>
        </div>
      </section>

      {/* Section Title */}
      <section className="max-w-7xl mx-auto px-6">

        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[#D9D5CC]">
          <ImageIcon size={20} strokeWidth={1.75} className="text-[#171717]" />
          <h3 className="text-lg font-medium text-[#171717]">
            Available Media
          </h3>
        </div>

        {/* Media Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 pb-14">

          {mediaData.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#D9D5CC] rounded-[4px] overflow-hidden hover:border-[#BDB8AE] transition-colors"
            >

              <div className="relative bg-[#F0EDE6]">
                <img
                  src={`http://localhost:5000/uploads/${item.original_url.split("\\").pop()}`}
                  alt={item.title}
                  className={`w-full h-56 object-cover ${
                    !item.isUnlocked ? "blur-md" : ""
                  }`}
                />
                {!item.isUnlocked && (
                  <div className="absolute inset-0 bg-black/10" />
                )}
              </div>

              <div className="p-5">

                <h4 className="font-medium text-base text-[#171717]">
                  {item.title}
                </h4>

                <div className="flex items-center gap-2 text-[#6B6862] mt-3 mb-4 text-sm">
                  <Coins size={16} strokeWidth={1.75} className="text-[#7A263A]" />
                  <span>{item.unlocked_price} coins</span>
                </div>

                {item.isUnlocked ? (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      disabled
                      className="flex items-center justify-center gap-1.5 border border-[#D9D5CC] py-2 rounded-[4px] font-medium text-sm text-[#276749]"
                    >
                      <Check size={14} strokeWidth={2} />
                      Unlocked
                    </button>

                    <button
                      onClick={() => navigate(`/media/${item.id}`)}
                      className="border border-[#C9C5BC] py-2 rounded-[4px] text-sm text-[#171717] hover:bg-[#F0EDE6] transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => unlockMedia(item.id)}
                    className="w-full flex items-center justify-center gap-2 bg-[#171717] hover:bg-[#30302E] py-2 rounded-[4px] text-sm font-medium text-white transition-colors"
                  >
                    <Lock size={14} strokeWidth={1.75} />
                    Unlock
                  </button>
                )}
              </div>

            </div>
          ))}
        </div>
      </section>
    </div>
  );
}