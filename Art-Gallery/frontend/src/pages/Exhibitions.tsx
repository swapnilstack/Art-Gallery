import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

const bg =
  "https://images.unsplash.com/photo-1756489478466-7eb8b15fbcfd?q=80&w=1170&auto=format&fit=crop";

const Exhibitions = () => {
  const [exhibitions, setExhibitions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sortAsc, setSortAsc] = useState(true);
  const [timers, setTimers] = useState({});

  useEffect(() => {
    axios.get("http://localhost:5000/api/exhibitions").then((res) => {
      setExhibitions(res.data);
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const newTimers = {};
      exhibitions.forEach((ex) => {
        const diff = new Date(ex.date) - new Date();
        if (diff > 0) {
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
          const minutes = Math.floor((diff / (1000 * 60)) % 60);
          const seconds = Math.floor((diff / 1000) % 60);
          newTimers[ex._id] = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        } else {
          newTimers[ex._id] = "Ongoing / Finished";
        }
      });
      setTimers(newTimers);
    }, 1000);

    return () => clearInterval(interval);
  }, [exhibitions]);

  const categories = ["All", "Nature", "Modern", "Urban", "Portraits"];

  const filtered = exhibitions
    .filter(
      (ex) =>
        (filter === "All" || ex.category === filter) &&
        ex.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortAsc
        ? new Date(a.date) - new Date(b.date)
        : new Date(b.date) - new Date(a.date)
    );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white">
      {/* Hero */}
      <div
        className="h-[350px] relative flex flex-col justify-center items-center"
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/60 backdrop-blur-sm" />
        <motion.h1
          className="text-6xl font-extrabold z-10 drop-shadow-2xl tracking-wider"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          ART EXHIBITIONS
        </motion.h1>
        <motion.p
          className="text-lg mt-3 z-10 opacity-90 tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Explore • Imagine • Experience
        </motion.p>
      </div>

      {/* Filter + Search + Sort */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 py-6">
        <div className="flex gap-3 flex-wrap justify-center">
          {categories.map((c, i) => (
            <motion.button
              key={i}
              whileTap={{ scale: 0.9 }}
              whileHover={{ scale: 1.1 }}
              onClick={() => setFilter(c)}
              className={`px-6 py-2 rounded-full border font-medium transition-colors ${
                filter === c
                  ? "bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white shadow-lg"
                  : "border-white/30 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {c}
            </motion.button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Search by name..."
          className="px-3 py-2 rounded-lg bg-white/10 text-white border border-white/30 outline-none placeholder:text-white/70 transition-all focus:ring-2 focus:ring-purple-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          className="px-4 py-2 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-lg shadow-lg text-white font-semibold hover:scale-105 transition-transform"
          onClick={() => setSortAsc(!sortAsc)}
        >
          Sort by Date {sortAsc ? "↑" : "↓"}
        </button>
      </div>

      {/* Exhibition Cards */}
      <div className="px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 pb-16">
  <AnimatePresence>
    {filtered.map((ex, index) => (
      <motion.div
        key={ex._id}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.08 }}
        whileHover={{ 
          scale: 1.06,
          rotateX: 5,
          rotateY: 5,
          transition: { duration: 0.4, type: "spring", stiffness: 200 } 
        }}
        className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-white/20 cursor-pointer relative transition-all hover:shadow-purple-500/60 transform perspective-1000"
        onClick={() => setSelected(ex)}
      >
        {new Date(ex.date) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) && (
          <span className="absolute top-3 right-3 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-black px-2 py-1 rounded-full text-xs font-bold shadow-lg">
            NEW
          </span>
        )}
        <div className="relative">
          <img
            src={ex.cover}
            className="h-56 w-full object-cover rounded-3xl transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/0 to-black/40 rounded-3xl"></div>
        </div>
        <div className="p-5 space-y-1">
          <h2 className="text-2xl font-bold tracking-wide">{ex.name}</h2>
          <p className="opacity-80 text-sm">{ex.category}</p>
          <p className="mt-2 bg-black/40 inline-block px-3 py-1 rounded-md text-sm">
            {ex.date}
          </p>
          <p className="mt-1 text-yellow-400 font-medium text-sm">
            {timers[ex._id]}
          </p>
        </div>
      </motion.div>
    ))}
  </AnimatePresence>
</div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/90 flex items-center justify-center p-5 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="bg-gray-900 text-white rounded-3xl p-6 max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/20"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-4xl font-extrabold mb-2">{selected.name}</h2>
              <p className="opacity-70 mb-3">{selected.category} • {selected.date}</p>
              <p className="text-lg leading-relaxed mb-5">{selected.description}</p>
              <p className="font-bold text-yellow-400 mb-5">{timers[selected._id]}</p>

              {/* Horizontal Gallery */}
              <h3 className="font-bold text-xl mb-2">Gallery</h3>
              <div className="flex gap-4 overflow-x-scroll pb-3 no-scrollbar">
                {selected.gallery.map((img, i) => (
                  <motion.img
                    key={i}
                    src={img}
                    className="rounded-xl w-56 h-44 object-cover cursor-pointer shadow-lg hover:scale-105 transition-transform"
                    onClick={() => setSelectedImage(img)}
                  />
                ))}
              </div>

              {/* Fullscreen Image */}
              <AnimatePresence>
                {selectedImage && (
                  <motion.div
                    className="fixed inset-0 bg-black/95 flex items-center justify-center z-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedImage(null)}
                  >
                    <img
                      src={selectedImage}
                      className="max-h-[90vh] max-w-[90vw] object-contain shadow-2xl rounded-xl"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Google Map */}
              <h3 className="font-bold text-xl mt-6 mb-2">Location</h3>
              <div className="w-full h-72 rounded-xl overflow-hidden shadow-lg border border-white/20">
                <iframe
                  src={`https://maps.google.com/maps?q=${selected.coordinates}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                  width="100%"
                  height="100%"
                  className="border-0"
                  allowFullScreen
                ></iframe>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="mt-5 px-6 py-2 rounded-lg bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 shadow-lg text-white font-semibold hover:scale-105 transition-transform"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Exhibitions;
