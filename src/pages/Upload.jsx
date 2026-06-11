import { useState } from "react";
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
        "/media/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      console.log(data);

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
      
      console.log(error.response?.data?.message ||
          "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">
      <div className="w-full max-w-lg bg-white/5 border border-white/10 rounded-3xl p-8">

        <h1 className="text-3xl font-bold text-white text-center mb-6">
          Upload Media
        </h1>

        <form
          onSubmit={handleUpload}
          className="space-y-5"
        >
          <input
            type="text"
            placeholder="Media Title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white"
          />

          <input
            type="number"
            placeholder="Unlock Price"
            value={unlockPrice}
            onChange={(e) =>
              setUnlockPrice(
                e.target.value
              )
            }
            className="w-full p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-white"
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setImage(
                e.target.files?.[0]
              )
            }
            className="w-full text-white"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold"
          >
            {loading
              ? "Uploading..."
              : "Upload Image"}
          </button>
        </form>
      </div>
    </div>
  );
}