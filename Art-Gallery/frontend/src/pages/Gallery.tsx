import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Share2, Download } from "lucide-react";
import { motion } from "framer-motion";

interface Artwork {
  _id: string;
  title: string;
  artist: string;
  description: string;
  image: string;
}

const Gallery: React.FC = () => {
  const navigate = useNavigate();
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedArtist, setSelectedArtist] = useState("All");
  const [visibleCount, setVisibleCount] = useState(8);
  const [likes, setLikes] = useState<{ [key: string]: boolean }>({});

  // Fetch artworks
  useEffect(() => {
    fetch("http://localhost:5000/api/artworks")
      .then((res) => res.json())
      .then((data) => setArtworks(data))
      .catch((err) => console.error("Error fetching artworks:", err));
  }, []);

  const artists = ["All", ...Array.from(new Set(artworks.map((a) => a.artist)))];

  const filteredArtworks = artworks.filter((art) => {
    const matchesArtist = selectedArtist === "All" || art.artist === selectedArtist;
    const matchesTitle = art.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesArtist && matchesTitle;
  });

  const loadMore = () => setVisibleCount((prev) => prev + 4);
  const toggleLike = (_id: string) => setLikes((prev) => ({ ...prev, [_id]: !prev[_id] }));

  const handleShare = (image: string) => {
    navigator.clipboard.writeText(image);
    alert("Image link copied to clipboard!");
  };

  const handleDownload = (image: string, title: string) => {
    const link = document.createElement("a");
    link.href = image;
    link.download = `${title}.jpg`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat py-20 px-6"
    style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1756489478466-7eb8b15fbcfd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
  }}
  >
      <h2 className="text-5xl md:text-6xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-600 to-blue-600 mb-16 drop-shadow-lg">
        🎨 Explore Our Masterpieces
      </h2>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4">
        <input
          type="text"
          placeholder="Search by title..."
          className="px-5 py-3 rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full sm:w-1/2 transition-all duration-300 hover:shadow-2xl"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          value={selectedArtist}
          onChange={(e) => setSelectedArtist(e.target.value)}
          className="px-5 py-3 rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full sm:w-1/4 transition-all duration-300 hover:shadow-2xl"
        >
          {artists.map((artist, idx) => (
            <option key={idx} value={artist}>
              {artist}
            </option>
          ))}
        </select>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {filteredArtworks.slice(0, visibleCount).map((art) => (
          <motion.div
            key={art._id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="relative bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer transition-all duration-500 hover:shadow-2xl"
          >
            <img
              src={art.image}
              alt={art.title}
              className="w-full h-72 object-cover rounded-t-2xl"
              onClick={() => navigate(`/artwork/${art._id}`)}
            />
            <div className="p-5">
              <h3
                className="text-xl font-bold text-gray-800 hover:text-indigo-600 transition-colors"
                title={art.title}
              >
                {art.title}
              </h3>
              <span className="inline-block bg-indigo-100 text-indigo-700 text-sm px-3 py-1 rounded-full mt-1">
                {art.artist}
              </span>
              <p
                className="text-gray-500 mt-2 text-sm line-clamp-2"
                title={art.description}
              >
                {art.description}
              </p>

              {/* Action Buttons */}
              <div className="flex items-center justify-between mt-4">
                <button
                  onClick={() => toggleLike(art._id)}
                  className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors"
                >
                  <Heart
                    size={22}
                    className={likes[art._id] ? "text-red-500 fill-red-500" : ""}
                  />
                </button>
                <button
                  onClick={() => handleShare(art.image)}
                  className="text-blue-500 hover:text-blue-700 transition-colors"
                >
                  <Share2 size={22} />
                </button>
                <button
                  onClick={() => handleDownload(art.image, art.title)}
                  className="text-green-500 hover:text-green-700 transition-colors"
                >
                  <Download size={22} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Load More Button */}
      {visibleCount < filteredArtworks.length && (
        <div className="flex justify-center mt-14">
          <button
            onClick={loadMore}
            className="px-8 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-full font-semibold shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default Gallery;
