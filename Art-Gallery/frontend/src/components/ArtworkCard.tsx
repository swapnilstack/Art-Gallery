import React from "react";
import { Link } from "react-router-dom";

interface ArtworkCardProps {
  image: string;
  title: string;
  artist: string;
  index: number; // new prop
}

const ArtworkCard: React.FC<ArtworkCardProps> = ({ image, title, artist, index }) => {
  return (
    <Link to={`/artwork/${index}`}>
      <div className="bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 
                      rounded-2xl shadow-lg overflow-hidden 
                      transform transition-all duration-500 
                      hover:scale-105 hover:-translate-y-2 hover:shadow-2xl
                      border border-white/40 backdrop-blur-lg">
        <div className="overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-64 object-cover rounded-t-2xl transition-transform duration-500 hover:scale-110"
          />
        </div>
        <div className="p-5 text-center">
          <h3 className="text-2xl font-bold bg-gradient-to-r from-fuchsia-600 via-pink-500 to-purple-600 text-transparent bg-clip-text drop-shadow-md transition-all duration-300 hover:drop-shadow-xl">
            {title}
          </h3>
          <p className="mt-2 text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 italic">
            by {artist}
          </p>
          <button className="mt-4 px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold shadow-md hover:shadow-lg hover:from-pink-500 hover:to-indigo-500 transition-all duration-300">
            View Details ✨
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ArtworkCard;
