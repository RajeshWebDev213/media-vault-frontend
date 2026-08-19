import { useEffect, useState } from "react";
import { ImageOff, Coins } from "lucide-react";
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
        "/api/media/my-uploads",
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
    <div className="min-h-screen bg-[#F7F4EE] px-6 py-10">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-8 pb-6 border-b border-[#D9D5CC]">
          <h1 className="text-2xl font-semibold text-[#171717]">
            My Uploads
          </h1>

          <p className="text-[#6B6862] mt-1.5 text-sm">
            Manage and view all your uploaded media.
          </p>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="text-center text-[#6B6862] text-sm py-10">
            Loading uploads...
          </div>
        ) : uploads.length === 0 ? (
          <div className="border border-[#D9D5CC] rounded-[4px] bg-white p-10 text-center">
            <ImageOff
              size={28}
              strokeWidth={1.5}
              className="mx-auto text-[#96928A] mb-3"
            />
            <h2 className="text-[#171717] text-base font-medium">
              No uploads found
            </h2>

            <p className="text-[#6B6862] mt-1.5 text-sm">
              Upload your first image to get started.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {uploads.map((item) => (


              <div
                key={item.id}
                className="bg-white border border-[#D9D5CC] rounded-[4px] overflow-hidden hover:border-[#BDB8AE] transition-colors"
              >
                <img
                  src={`http://localhost:5000/uploads/${item.original_url.split("\\").pop()}`}
                  alt={item.title}
                  className="w-full h-56 object-cover bg-[#F0EDE6]"
                />

                <div className="p-5">
                  <h2 className="text-[#171717] text-base font-medium">
                    {item.title}
                  </h2>

                  <div className="flex items-center justify-between mt-3">
                    <span className="flex items-center gap-1.5 text-[#7A263A] text-sm font-medium">
                      <Coins size={14} strokeWidth={1.75} />
                      {item.unlocked_price} Coins
                    </span>

                    <span className="text-[#96928A] text-sm">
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