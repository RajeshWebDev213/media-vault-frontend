import { CheckCircle, ImageOff } from "lucide-react";
import { useState, useEffect } from "react";
import api from "../services/api";

export default function Purchases() {
  const [purchases, setPurchases] = useState([]);

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const token = localStorage.getItem("token");

        const { data } = await api.get(
          "/api/purchase/purchases",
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
    <div className="min-h-screen bg-[#F7F4EE] text-[#171717] p-6">
      <div className="max-w-7xl mx-auto">

        <div className="mb-8 pb-6 border-b border-[#D9D5CC]">
          <h1 className="text-2xl font-semibold text-[#171717]">
            Purchased Media
          </h1>

          <p className="text-[#6B6862] mt-1.5 text-sm">
            View all your unlocked premium content
          </p>
        </div>

        {purchases.length === 0 ? (
          <div className="border border-[#D9D5CC] rounded-[4px] bg-white p-10 text-center">
            <ImageOff
              size={28}
              strokeWidth={1.5}
              className="mx-auto text-[#96928A] mb-3"
            />
            <h2 className="text-base font-medium text-[#171717]">
              No purchases yet
            </h2>

            <p className="text-[#6B6862] mt-1.5 text-sm">
              Unlock media from the home page.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

            {purchases.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#D9D5CC] rounded-[4px] overflow-hidden hover:border-[#BDB8AE] transition-colors"
              >
                <img
                  src={`http://localhost:5000/uploads/${item.media.original_url.split("\\").pop()}`}
                  alt={item.media.title}
                  className="w-full h-56 object-cover bg-[#F0EDE6]"
                />

                <div className="p-5">

                  <div className="flex items-center gap-1.5 text-[#276749] mb-3 text-sm font-medium">
                    <CheckCircle size={15} strokeWidth={1.75} />
                    Unlocked
                  </div>

                  <h2 className="text-base font-medium text-[#171717]">
                    {item.media.title}
                  </h2>

                  <p className="text-[#96928A] text-sm mt-2">
                    Purchased on{" "}
                    {new Date(
                      item.purchased_at
                    ).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}