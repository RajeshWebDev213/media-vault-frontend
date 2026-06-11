import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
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
        await api.get(`/media/${id}`);

      setMedia(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!media)
    return (
      <div className="text-white">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-4xl mx-auto">

        <img
          src={`http://localhost:5000/uploads/${media.original_url.split("\\").pop()}`}
          alt={media.title}
          className="w-full rounded-3xl"
        />

        <h1 className="text-4xl font-bold mt-6">
          {media.title}
        </h1>

        <p className="text-violet-400 mt-3">
          {media.unlocked_price} Coins
        </p>
      </div>
    </div>
  );
}