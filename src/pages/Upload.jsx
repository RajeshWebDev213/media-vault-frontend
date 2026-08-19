import { useState } from "react";
import { UploadCloud } from "lucide-react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Upload() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [unlockPrice, setUnlockPrice] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter a title");
      return;
    }

    if (!unlockPrice) {
      alert("Please enter unlock price");
      return;
    }

    if (!image) {
      alert("Please select an image");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", title);
      formData.append(
        "unlocked_price",
        unlockPrice
      );
      formData.append("image", image);

      const token =
        localStorage.getItem("token");

      const { data } = await api.post(
        "/api/media/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      alert("Image uploaded successfully");
      navigate("/");
      setTitle("");
      setUnlockPrice("");
      setImage(null);
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Upload failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-[#171717]">
            Upload media
          </h1>

          <p className="text-sm text-[#6B6862] mt-1.5">
            Add a new item to your collection
          </p>
        </div>

        {/* Panel */}
        <div className="bg-white border border-[#D9D5CC] rounded-[4px] p-8">

          <form onSubmit={handleUpload} className="space-y-5" noValidate>

            {/* Title */}
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-[#171717] mb-1.5"
              >
                Title
              </label>

              <input
                id="title"
                type="text"
                placeholder="Media title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-white border border-[#D9D5CC] rounded-[4px] py-2.5 px-3 text-sm text-[#171717] placeholder:text-[#96928A] outline-none transition-colors focus:border-[#171717] focus:ring-1 focus:ring-[#171717]/10"
              />
            </div>

            {/* Unlock Price */}
            <div>
              <label
                htmlFor="unlockPrice"
                className="block text-sm font-medium text-[#171717] mb-1.5"
              >
                Unlock price
              </label>

              <input
                id="unlockPrice"
                type="number"
                placeholder="e.g. 50"
                value={unlockPrice}
                onChange={(e) => setUnlockPrice(e.target.value)}
                className="w-full bg-white border border-[#D9D5CC] rounded-[4px] py-2.5 px-3 text-sm text-[#171717] placeholder:text-[#96928A] outline-none transition-colors focus:border-[#171717] focus:ring-1 focus:ring-[#171717]/10"
              />

              <p className="text-xs text-[#96928A] mt-1.5">
                Amount in coins required to unlock this media.
              </p>
            </div>

            {/* Image */}
            <div>
              <label
                htmlFor="image"
                className="block text-sm font-medium text-[#171717] mb-1.5"
              >
                Image
              </label>

              <label
                htmlFor="image"
                className="flex flex-col items-center justify-center gap-2 border border-dashed border-[#D9D5CC] rounded-[4px] py-6 px-3 text-center cursor-pointer hover:border-[#BDB8AE] hover:bg-[#F0EDE6] transition-colors"
              >
                <UploadCloud size={20} strokeWidth={1.5} className="text-[#96928A]" />
                <span className="text-sm text-[#6B6862]">
                  {image ? image.name : "Click to select an image"}
                </span>
              </label>

              <input
                id="image"
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files?.[0])}
                className="hidden"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-[4px] bg-[#171717] text-sm font-medium text-white transition-colors hover:bg-[#30302E] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Uploading..." : "Upload image"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}