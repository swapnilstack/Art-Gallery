import React from "react";
import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
  const navigate = useNavigate();

  const featuredArtworks = [
    "https://images.unsplash.com/photo-1601294268422-7473cdf7467e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cGFpbnRpbmclMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww",
    "https://images.unsplash.com/photo-1705254613799-da8cea6925bc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHBhaW50aW5nJTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D",
    "https://images.unsplash.com/photo-1756131431158-259d06870449?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGFpbnRpbmclMjBhcnQlMjBpbWFnZXN8ZW58MHx8MHx8fDA%3D",
    "https://images.unsplash.com/photo-1735556159867-193979a367d8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBhaW50aW5nJTIwYXJ0JTIwaW1hZ2VzfGVufDB8fDB8fHww",
    "https://media.istockphoto.com/id/480849669/photo/small-girl-playing-with-colors.jpg?s=1024x1024&w=is&k=20&c=K1ys-TJxUUwBHnjn6bDZGaxI0-jOt3RS1c1kyensEYQ=",
    "https://media.istockphoto.com/id/666296622/photo/hindu-gods-dancing-on-a-fresco-with-colorful-paints-on-carved-wall-of-19th-century-house-in.jpg?s=1024x1024&w=is&k=20&c=ZnGBOOVHqHjocEBm0Tv1kaPkXyPM_eUsVdZONLSVImU=",
  ];

  const floatingImages = [
    "https://plus.unsplash.com/premium_vector-1750106217811-e573b5219864?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=600",
    "https://plus.unsplash.com/premium_vector-1713201017274-e9e97d783e75?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjV8fGFydHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
    "https://plus.unsplash.com/premium_vector-1737627530646-1c4987e84338?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=600",
    "https://images.unsplash.com/vector-1742739891335-8c946e23aa48?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=600",
  ];

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative h-screen w-full flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/vector-1755092055517-0b0f2308e72d?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=600"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Floating Images */}
        {floatingImages.map((img, idx) => (
          <img
            key={idx}
            src={img}
            className={`absolute w-64 h-44 object-cover rounded-xl shadow-2xl animate-float-adv-${idx}`}
            style={{
              top: `${10 + idx * 20}%`,
              left: `${5 + idx * 25}%`,
              animationDelay: `${idx * 0.5}s`,
            }}
          />
        ))}

        {/* Text Content */}
        <div className="relative z-10 flex flex-col items-center justify-center">
         <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-700 mb-4 drop-shadow-lg">
             Welcome to the Art Gallery
          </h1>
          <p className="text-lg sm:text-xl text-black max-w-2xl mb-6 drop-shadow-md">
            Explore stunning collections from talented artists worldwide. Immerse yourself in creativity and beauty.
          </p>
          <button
            onClick={() => navigate("/gallery")}
            className="px-6 py-3 rounded-full text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
             Explore Gallery
          </button>
        </div>
      </div>

      {/* Featured Collections */}
      <div className="px-6 py-16 max-w-7xl mx-auto">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-6 text-center">
          Featured Collections
        </h2>
        <p className="text-gray-600 text-center mb-12">
          Scroll down to see some of the amazing artworks from our gallery.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {featuredArtworks.map((img, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              <img
                src={img}
                alt={`Featured Artwork ${index + 1}`}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white font-semibold text-lg">
                Artwork {index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Animation Styles */}
      <style>
        {`
          @keyframes float-adv-0 {
            0% { transform: translate(0,0) rotate(0deg); }
            25% { transform: translate(20px,-10px) rotate(2deg); }
            50% { transform: translate(0,-20px) rotate(-2deg); }
            75% { transform: translate(-20px,-10px) rotate(1deg); }
            100% { transform: translate(0,0) rotate(0deg); }
          }
          @keyframes float-adv-1 {
            0% { transform: translate(0,0) rotate(0deg); }
            25% { transform: translate(-25px,10px) rotate(-3deg); }
            50% { transform: translate(0,-15px) rotate(2deg); }
            75% { transform: translate(25px,-5px) rotate(1deg); }
            100% { transform: translate(0,0) rotate(0deg); }
          }
          @keyframes float-adv-2 {
            0% { transform: translate(0,0) rotate(0deg); }
            25% { transform: translate(15px,5px) rotate(1deg); }
            50% { transform: translate(-10px,-25px) rotate(-2deg); }
            75% { transform: translate(-5px,15px) rotate(1deg); }
            100% { transform: translate(0,0) rotate(0deg); }
          }
          @keyframes float-adv-3 {
            0% { transform: translate(0,0) rotate(0deg); }
            25% { transform: translate(-15px,10px) rotate(2deg); }
            50% { transform: translate(10px,-20px) rotate(-1deg); }
            75% { transform: translate(5px,5px) rotate(1deg); }
            100% { transform: translate(0,0) rotate(0deg); }
          }

          .animate-float-adv-0 { animation: float-adv-0 8s ease-in-out infinite; }
          .animate-float-adv-1 { animation: float-adv-1 7s ease-in-out infinite; }
          .animate-float-adv-2 { animation: float-adv-2 9s ease-in-out infinite; }
          .animate-float-adv-3 { animation: float-adv-3 6s ease-in-out infinite; }

          .animate-float-adv-0, .animate-float-adv-1, .animate-float-adv-2, .animate-float-adv-3 {
            filter: drop-shadow(0 10px 15px rgba(0,0,0,0.3));
          }
        `}
      </style>
    </div>
  );
};

export default Home;
