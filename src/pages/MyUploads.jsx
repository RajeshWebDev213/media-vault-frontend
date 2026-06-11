import { useEffect, useState } from "react";
import api from "../services/api";

export default function MyUploads() {
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUploads();
  }, []);

  const fetchUploads = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await api.get(
        "/media/my-uploads",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUploads(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-10 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute w-72 h-72 bg-violet-600/20 blur-[120px] rounded-full top-10 left-10" />
      <div className="absolute w-72 h-72 bg-blue-600/20 blur-[120px] rounded-full bottom-10 right-10" />

      <div className="relative max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white">
            My Uploads
          </h1>

          <p className="text-zinc-400 mt-2">
            Manage and view all your uploaded media.
          </p>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center text-zinc-400">
            Loading uploads...
          </div>
        ) : uploads.length === 0 ? (
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-10 text-center">
            <h2 className="text-white text-xl font-semibold">
              No uploads found
            </h2>

            <p className="text-zinc-400 mt-2">
              Upload your first image to get started.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {uploads.map((item) => (
            
            
              <div
                key={item.id}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-xl hover:border-violet-500 transition"
              >
              <img
  src={`http://localhost:5000/uploads/${item.original_url.split("\\").pop()}`}
  alt={item.title}
  className="w-full h-56 object-cover"
/>

                <div className="p-5">
                  <h2 className="text-white text-lg font-semibold">
                    {item.title}
                  </h2>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-violet-400 font-medium">
                      {item.unlocked_price} Coins
                    </span>

                    <span className="text-zinc-500 text-sm">
                      #{item.id}
                    </span>
                  </div>
                </div>
              </div>
))}
          </div>
        )}
      </div>
    </div>
  );
}