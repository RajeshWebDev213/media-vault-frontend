import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Coins } from "lucide-react";
import api from "../services/api";

export default function MediaDetails() {
  const { id } = useParams();

  const [media, setMedia] = useState(null);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const { data } =
        await api.get(`/api/media/${id}`);

      setMedia(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!media)
    return (
      <div className="min-h-screen bg-[#F7F4EE] flex items-center justify-center text-[#6B6862] text-sm">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#171717] p-6 md:p-10">
      <div className="max-w-4xl mx-auto">

        <div className="border border-[#D9D5CC] rounded-[4px] overflow-hidden bg-white">
          <img
            src={`http://localhost:5000/uploads/${media.original_url.split("\\").pop()}`}
            alt={media.title}
            className="w-full object-cover"
          />
        </div>

        <h1 className="text-2xl font-semibold mt-6 text-[#171717]">
          {media.title}
        </h1>

        <div className="flex items-center gap-2 text-[#7A263A] mt-3 text-sm font-medium">
          <Coins size={16} strokeWidth={1.75} />
          {media.unlocked_price} Coins
        </div>
      </div>
    </div>
  );
}