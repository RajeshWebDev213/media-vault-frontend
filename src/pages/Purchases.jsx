import { Download, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";
import api from "../services/api";

export default function Purchases() {
  const [purchases, setPurchases] = useState([]);

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const token = localStorage.getItem("token");

        const { data } = await api.get(
          "/purchase/purchases",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setPurchases(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchPurchases();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-6">
      <div className="max-w-7xl mx-auto">

        <div className="mb-10">
          <h1 className="text-4xl font-bold">
            Purchased Media
          </h1>

          <p className="text-zinc-400 mt-2">
            View all your unlocked premium content
          </p>
        </div>

        {purchases.length === 0 ? (
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center">
            <h2 className="text-xl font-semibold">
              No Purchases Yet
            </h2>

            <p className="text-zinc-400 mt-2">
              Unlock media from the home page.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {purchases.map((item) => (
              <div
                key={item.id}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden hover:border-violet-500 transition"
              >
                <img
                  src={`http://localhost:5000/uploads/${item.media.original_url.split("\\").pop()}`}
                  alt={item.media.title}
                  className="w-full h-60 object-cover"
                />

                <div className="p-5">

                  <div className="flex items-center gap-2 text-green-400 mb-3">
                    <CheckCircle size={18} />
                    Unlocked
                  </div>

                  <h2 className="text-xl font-semibold">
                    {item.media.title}
                  </h2>

                  <p className="text-zinc-400 text-sm mt-2">
                    Purchased on{" "}
                    {new Date(
                      item.purchased_at
                    ).toLocaleDateString()}
                  </p>

                  {/* <a
                    href={`http://localhost:5000/uploads/${item.media.original_url.split("\\").pop()}`}
                    download
                    className="mt-5 w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 py-3 rounded-xl transition"
                  >
                    <Download size={18} />
                    Download
                  </a> */}

                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}