import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Heart, Share2, Download, ArrowLeft, X } from "lucide-react";

interface Artwork {
  _id: string;
  title: string;
  artist: string;
  description: string;
  image: string;
}

const ArtworkDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [artwork, setArtwork] = useState<Artwork | null>(null);
  const [liked, setLiked] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:5000/api/artworks/${id}`)
      .then((res) => res.json())
      .then((data) => setArtwork(data))
      .catch((err) => console.error("Error fetching artwork:", err));
  }, [id]);

  if (!artwork) return <p className="text-center mt-20">Loading artwork...</p>;

  const handleLike = () => setLiked(!liked);
  const handleShare = () => {
    navigator.clipboard.writeText(artwork.image);
    alert("Image link copied to clipboard!");
  };
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = artwork.image;
    link.download = `${artwork.title}.jpg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 pt-28 px-4 md:px-16 pb-16">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-indigo-600 font-semibold mb-6"
      >
        <ArrowLeft size={20} /> Back to Gallery
      </button>

      <div className="flex flex-col md:flex-row gap-8 rounded-xl overflow-hidden">
        {/* Artwork Image */}
        <img
          src={artwork.image}
          alt={artwork.title}
          className="w-full md:w-1/2 h-auto object-cover rounded-xl cursor-pointer hover:ring-4 hover:ring-pink-400 transition-all"
          onClick={() => setModalOpen(true)}
        />

        {/* Info Panel with Pink Background */}
        <div className="flex-1 flex flex-col justify-between bg-pink-100/90 p-6 md:p-8 rounded-xl shadow-lg">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-pink-900">
              {artwork.title}
            </h2>
            <p className="text-pink-800 text-lg mb-2">By {artwork.artist}</p>
            <p className="text-pink-700 text-base md:text-lg">{artwork.description}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1 text-pink-800 hover:text-red-500 transition-colors ${
                liked ? "text-red-500 fill-red-500" : ""
              }`}
            >
              <Heart size={24} /> {liked ? "Liked" : "Like"}
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-1 text-blue-500 hover:text-blue-700 transition-colors"
            >
              <Share2 size={24} /> Share
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1 text-green-500 hover:text-green-700 transition-colors"
            >
              <Download size={24} /> Download
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-pink-500 hover:text-pink-700 transition-colors z-50"
            >
              <X size={28} />
            </button>
            <img
              src={artwork.image}
              alt={artwork.title}
              className="w-full h-auto object-contain rounded-2xl p-4"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ArtworkDetail;
