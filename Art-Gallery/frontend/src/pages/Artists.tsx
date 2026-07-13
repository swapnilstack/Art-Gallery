// Artists.jsx
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Heart,
  MessageCircle,
  Share2,
  Download,
  ArrowLeft,
  ArrowRight,
  X,
} from "lucide-react";

const artistsData = [
  {
    id: 1,
    name: "Aarav Mehra",
    photo:
      "https://plus.unsplash.com/premium_photo-1661602011150-6c6f8b9ba788?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE2fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600",
    bio: "Contemporary painter exploring light, shadow, and everyday stories.",
    rating: 4,
    artworks: [
      "https://plus.unsplash.com/premium_vector-1750562517145-f64e366bdcc7?auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/vector-1761877867614-422ee7493f0b?auto=format&fit=crop&q=60&w=600",
      "https://plus.unsplash.com/premium_vector-1708810702187-82771312c445?auto=format&fit=crop&q=60&w=600",
       "https://plus.unsplash.com/premium_photo-1676668708126-39b12a0e9d96?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YXJ0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
       "https://plus.unsplash.com/premium_vector-1721827423337-7824e54eba81?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGFydCUyMHdhbGxwYXBlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
       "https://plus.unsplash.com/premium_vector-1720840735397-5744ae3ae97c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YXJ0JTIwd2FsbHBhcGVyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      
    ],
  },
  {
    id: 2,
    name: "Maya Kapoor",
    photo:
      "https://plus.unsplash.com/premium_photo-1673039393866-130d3d092b66?auto=format&fit=crop&q=60&w=600",
    bio: "Digital illustrator blending folklore with modern color palettes.",
    rating: 5,
    artworks: [
      "https://plus.unsplash.com/premium_vector-1724318813550-0dab86c3b0e0?auto=format&fit=crop&q=60&w=600",
      "https://plus.unsplash.com/premium_vector-1689096864394-7ca132a3c9c1?auto=format&fit=crop&q=60&w=600",
     "https://images.unsplash.com/photo-1577083165633-14ebcdb0f658?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGFydHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
    ],
  },
  {
    id: 3,
    name: "Riya Sharma",
    photo:
      "https://plus.unsplash.com/premium_photo-1762456150879-e7978364ca2c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1pbi1zYW1lLXNlcmllc3wzfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=300",
    bio: "Mixed media artist focusing on surreal female portraits.",
    rating: 4,
    artworks: [
      "https://plus.unsplash.com/premium_photo-1675813863340-b7e84c4a1fb0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGFydHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1482160549825-59d1b23cb208?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGFydHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1577084381380-3b9ea4153664?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGFydHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      "https://media.istockphoto.com/id/1654916078/photo/abstract-rough-colorful-multicolored-art-on-canvas.webp?a=1&b=1&s=612x612&w=0&k=20&c=_rbxN0I-o9dz5MDfmkFBCSQnIa9ozcxDjcBah6qNNaw=",
    ],
  },
  {
    id: 4,
    name: "Kabir Malhotra",
    photo:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=600&q=80",
    bio: "Sculptor transforming raw materials into expressive human forms.",
    rating: 5,
    artworks: [
      "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&q=60&w=600",
    ],
  },
  {
    id: 5,
    name: "Meera Sinha",
    photo:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    bio: "Minimalist photographer capturing moments of serenity.",
    rating: 5,
    artworks: [
      "https://media.istockphoto.com/id/1396849646/photo/black-pink-background-on-the-black-part-colorful-transparent-beads-and-pink-flower-and-pink.webp?a=1&b=1&s=612x612&w=0&k=20&c=WfGNCjAX7sw7Xpgf--6xPdvDfobjo71dYWEWfla-nv0=",
      "https://images.unsplash.com/photo-1601575723029-05e5867fd24b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmxhY2slMjBwaW5rJTIwYXJ0JTIwaW1hZ2VzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1749742756679-678e39a9b31d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YmxhY2slMjBwaW5rJTIwYXJ0JTIwaW1hZ2VzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1725367988515-708b2ed38263?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGJsYWNrJTIwcGluayUyMGFydCUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1740053533853-ffe68f5bd3df?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGJsYWNrJTIwcGluayUyMGFydCUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
    ],
  },
  {
    id: 6,
    name: "Vihaan Desai",
    photo:
      "https://plus.unsplash.com/premium_photo-1703382943438-6e6a9c594cdd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE5fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600",
    bio: "Street artist merging graffiti and pop surrealism.",
    rating: 4,
    artworks: [
      "https://images.unsplash.com/photo-1530406831759-15c5c0cbce8b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3RyZWV0JTIwYXJ0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1583225238311-0278ade1070d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3RyZWV0JTIwYXJ0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1611063158871-7dd3ed4a2ac8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c3RyZWV0JTIwYXJ0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1517776832751-0a7e6993de03?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHN0cmVldCUyMGFydHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1596008565809-7d880cd81801?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHN0cmVldCUyMGFydHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",

    ],
  },
  {
    id: 7,
    name: "Ishita Verma",
    photo:
      "https://plus.unsplash.com/premium_photo-1762456150883-33f4d36a56b0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1pbi1zYW1lLXNlcmllc3w0fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=300",
    bio: "Fashion illustrator inspired by Indian traditions.",
    rating: 5,
    artworks: [
      "https://images.unsplash.com/photo-1748722145062-b6dfd6c97e59?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHRyYWRpdGlvaW5hbCUyMHBhaW50aW5nc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      "https://media.istockphoto.com/id/969591436/photo/colourful-tanjore-paintings-displayed-at-the-hotel-lobby-kumbakonam-tamil-nadu-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=qeG0c-lRaWrFe3P_qK5hCkFeKRM5KUKlQLoB2SV3Bjw=",
      "https://media.istockphoto.com/id/969591436/photo/colourful-tanjore-paintings-displayed-at-the-hotel-lobby-kumbakonam-tamil-nadu-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=qeG0c-lRaWrFe3P_qK5hCkFeKRM5KUKlQLoB2SV3Bjw=",
      "https://media.istockphoto.com/id/1963114217/photo/wall-painting-of-a-rajasthani-woman-wear-ghunghat.webp?a=1&b=1&s=612x612&w=0&k=20&c=VRFWfMNzYgMddIGa-_H_FgiV_O1jo0m_HxdV0BmqrBw=",
      "https://media.istockphoto.com/id/927518020/photo/mural-typical-traditional-kerala-style-antique-painting.webp?a=1&b=1&s=612x612&w=0&k=20&c=iDJbp5QHDS9Kv22PfQIDcFPPWcaG166yboKQC5VccXU=",
    ],
  },
  {
    id: 8,
    name: "Dev Raj",
    photo:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80",
    bio: "Calligraphy artist exploring spiritual design and lettering.",
    rating: 4,
    artworks: [
      "https://images.unsplash.com/photo-1603224288850-cf0a7939278c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FsbGlncmFwaHklMjBwYWludGluZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1603534274211-cc957517bfe0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FsbGlncmFwaHklMjBwYWludGluZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1731405717211-00dc10f91792?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNhbGxpZ3JhcGh5JTIwcGFpbnRpbmdzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1720700955633-63e99df2a092?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNhbGxpZ3JhcGh5JTIwcGFpbnRpbmdzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
    ],
  },
  {
    id: 9,
    name: "Ananya Nair",
    photo:
      "https://plus.unsplash.com/premium_photo-1664541336887-57432364f646?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDh8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600",
    bio: "Abstract painter mixing colors and emotions on large canvases.",
    rating: 5,
    artworks: [
      "https://images.unsplash.com/photo-1541512416146-3cf58d6b27cc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGFic3RyYWN0JTIwcGFpbnRpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1596952896222-0f5ad38e5af0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGFic3RyYWN0JTIwcGFpbnRpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
      "https://media.istockphoto.com/id/2013410598/photo/detail-of-the-painting-as-a-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=qMDXQct2HHHgb-N9ZKJCMxxqGalsjhsSh9NACp2Yni4=",
      "https://images.unsplash.com/photo-1596952896222-0f5ad38e5af0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGFic3RyYWN0JTIwcGFpbnRpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
    ],
  },
  {
    id: 10,
    name: "Kunal Bhatia",
    photo:
      "https://plus.unsplash.com/premium_photo-1661492021023-6e25b31eacea?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDV8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=600",
    bio: "Architectural photographer capturing geometric harmony.",
    rating: 4,
    artworks: [
      "https://images.unsplash.com/photo-1603224288850-cf0a7939278c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FsbGlncmFwaHklMjBwYWludGluZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1603534274211-cc957517bfe0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FsbGlncmFwaHklMjBwYWludGluZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1731405717211-00dc10f91792?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNhbGxpZ3JhcGh5JTIwcGFpbnRpbmdzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1720700955633-63e99df2a092?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNhbGxpZ3JhcGh5JTIwcGFpbnRpbmdzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
    ],
  },
  {
    id: 11,
    name: "Sara Qureshi",
    photo:
      "https://plus.unsplash.com/premium_photo-1664541336508-455722a4b6a3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDIxfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600",
    bio: "Conceptual artist working with digital surrealism.",
    rating: 5,
    artworks: [
      "https://images.unsplash.com/photo-1712460721626-6107e3661e4c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29uY2VwdHVhbCUyMHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1711954244044-45f18daa839f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29uY2VwdHVhbCUyMHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1711928341562-035c3c161a43?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGNvbmNlcHR1YWwlMjBwb3J0cmFpdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1712462406339-353757783ccb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29uY2VwdHVhbCUyMHBvcnRyYWl0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
    ],
  },
  {
    id: 12,
    name: "Aditya Khanna",
    photo:
      "https://plus.unsplash.com/premium_photo-1664461667123-9ea189cdee3b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE3fHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=600",
    bio: "Visual designer focusing on futuristic digital artwork.",
    rating: 4,
    artworks: [
      "https://images.unsplash.com/photo-1509343256512-d77a5cb3791b?auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1625480862796-0c98d38ebd6a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHZpc3VhbCUyMGRlc2lnbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?auto=format&fit=crop&q=60&w=600",
      "https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmlzdWFsJTIwZGVzaWdufGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
    ],
  },
];

// 💬 Preset realistic comments for variety
const presetComments = [
  "Amazing detail and color combination!",
  "This artwork feels so alive 😍",
  "Truly inspiring piece of creativity!",
  "Love how the mood is captured here 👏",
  "Wow, this is museum-worthy!",
  "So much emotion in one frame ❤️",
];

const Artists = () => {
  const [query, setQuery] = useState("");
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [ratings, setRatings] = useState(() =>
    artistsData.reduce((acc, a) => ({ ...acc, [a.id]: a.rating || 0 }), {})
  );

  const [likedImages, setLikedImages] = useState({});
  const [likeCounts, setLikeCounts] = useState(() =>
    artistsData.reduce((acc, artist) => {
      artist.artworks.forEach(
        (a) => (acc[a] = Math.floor(Math.random() * 3000) + 500)
      );
      return acc;
    }, {})
  );

  // Comments per image
  const [comments, setComments] = useState(() => {
    const initial = {};
    artistsData.forEach((artist) => {
      artist.artworks.forEach((img) => {
        // 2-3 random preset comments per image
        initial[img] = presetComments.sort(() => 0.5 - Math.random()).slice(0, 3);
      });
    });
    return initial;
  });

  const [commentText, setCommentText] = useState({});

  // ------------------------ FILTER ------------------------
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return artistsData;
    return artistsData.filter((a) => a.name.toLowerCase().includes(q));
  }, [query]);

  // ------------------------ HANDLERS ------------------------
  const setRating = (id, value) => setRatings((prev) => ({ ...prev, [id]: value }));

  const closeLightbox = () => setSelectedIndex(null);

  const nextImage = () => {
    if (selectedArtist && selectedIndex !== null) {
      setSelectedIndex((prev) => (prev + 1) % selectedArtist.artworks.length);
    }
  };

  const prevImage = () => {
    if (selectedArtist && selectedIndex !== null) {
      setSelectedIndex(
        (prev) => (prev - 1 + selectedArtist.artworks.length) % selectedArtist.artworks.length
      );
    }
  };

  const toggleLike = (imgUrl) => {
    setLikedImages((prev) => {
      const alreadyLiked = prev[imgUrl];
      setLikeCounts((counts) => ({
        ...counts,
        [imgUrl]: alreadyLiked ? counts[imgUrl] - 1 : counts[imgUrl] + 1,
      }));
      return { ...prev, [imgUrl]: !alreadyLiked };
    });
  };

  const handleCommentSubmit = (imgUrl) => {
    const text = commentText[imgUrl]?.trim();
    if (!text) return;

    setComments((prev) => ({
      ...prev,
      [imgUrl]: [...(prev[imgUrl] || []), text],
    }));

    setCommentText((prev) => ({ ...prev, [imgUrl]: "" }));
  };

  // ------------------------ RENDER ------------------------
  return (
    <div
  className="min-h-screen bg-cover bg-center bg-no-repeat py-20 px-6"
  style={{
    backgroundImage: "url('https://images.unsplash.com/photo-1756489478466-7eb8b15fbcfd?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
  }}
>
      <div className="max-w-6xl mx-auto">
        {/* Header + Search */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-800">🎨 Featured Artists</h1>
            <p className="mt-2 text-gray-600">
              Discover curated artists — search, explore, like and comment on stunning artworks.
            </p>
          </div>

          <div className="w-full sm:w-80">
            <input
              className="w-full py-3 pl-4 pr-12 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none"
              placeholder="Search artists by name..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Artists Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filtered.map((artist) => (
            <motion.div
              key={artist.id}
              whileHover={{ translateY: -6 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border"
            >
              <img src={artist.photo} alt={artist.name} className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-800">{artist.name}</h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{artist.bio}</p>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button key={s} onClick={() => setRating(artist.id, s)}>
                      <Star
                        size={18}
                        className={s <= (ratings[artist.id] || 0) ? "text-yellow-400" : "text-gray-300"}
                      />
                    </button>
                  ))}
                  <span className="text-sm text-gray-500">{ratings[artist.id] || 0}.0</span>
                </div>

                <button
                  onClick={() => setSelectedArtist(artist)}
                  className="mt-4 w-full py-2 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold shadow hover:shadow-lg transition"
                >
                  View Portfolio
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Portfolio Modal */}
      <AnimatePresence>
        {selectedArtist && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            >
              <div className="flex items-center justify-between p-5 border-b">
                <div className="flex items-center gap-4">
                  <img
                    src={selectedArtist.photo}
                    alt={selectedArtist.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-indigo-100"
                  />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedArtist.name}</h2>
                    <p className="text-sm text-gray-500">{selectedArtist.bio}</p>
                  </div>
                </div>
                <button
                  className="px-3 py-2 rounded-lg text-sm bg-gray-100 hover:bg-gray-200"
                  onClick={() => setSelectedArtist(null)}
                >
                  Close
                </button>
              </div>

              {/* Portfolio Grid */}
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-4">Portfolio</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {selectedArtist.artworks.map((img, i) => (
                    <div
                      key={i}
                      className="rounded-lg overflow-hidden bg-gray-50 shadow-sm cursor-pointer"
                      onClick={() => setSelectedIndex(i)}
                    >
                      <img
                        src={img}
                        alt={`Artwork ${i + 1}`}
                        className="w-full h-48 object-cover hover:scale-105 transition-transform"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedArtist && selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/80 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* IMAGE + NAV */}
            <div className="relative flex items-center justify-center w-full max-w-4xl">
              <button onClick={prevImage} className="absolute left-4 bg-white/20 hover:bg-white/40 p-2 rounded-full">
                <ArrowLeft className="text-white" />
              </button>

              <img
                src={selectedArtist.artworks[selectedIndex]}
                alt="Artwork preview"
                className="max-h-[75vh] w-auto rounded-xl shadow-2xl object-contain"
              />

              <button onClick={nextImage} className="absolute right-4 bg-white/20 hover:bg-white/40 p-2 rounded-full">
                <ArrowRight className="text-white" />
              </button>

              <button onClick={closeLightbox} className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 p-2 rounded-full">
                <X className="text-white" />
              </button>
            </div>

            {/* Like + Actions */}
            <div className="mt-6 flex flex-col items-center text-white">
              <p className="mb-3 text-gray-300 text-sm">
                ❤️ {likeCounts[selectedArtist.artworks[selectedIndex]]?.toLocaleString()} Likes
              </p>

              <div className="flex gap-6 text-lg">
                <button
                  className={`flex items-center gap-2 ${
                    likedImages[selectedArtist.artworks[selectedIndex]]
                      ? "text-pink-400"
                      : "hover:text-pink-400"
                  }`}
                  onClick={() => toggleLike(selectedArtist.artworks[selectedIndex])}
                >
                  <Heart
                    fill={
                      likedImages[selectedArtist.artworks[selectedIndex]]
                        ? "currentColor"
                        : "none"
                    }
                  />
                  Like
                </button>

                <button className="flex items-center gap-2 hover:text-blue-400">
                  <MessageCircle /> Comment
                </button>

                <button className="flex items-center gap-2 hover:text-green-400">
                  <Share2 /> Share
                </button>

                <a
                  href={selectedArtist.artworks[selectedIndex]}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-yellow-400"
                >
                  <Download /> Download
                </a>
              </div>
            </div>

            {/* Comments per image */}
            <div className="mt-6 w-full max-w-lg bg-white rounded-xl p-4 shadow-lg">
              <h4 className="text-gray-800 font-semibold mb-3">Comments</h4>

              <div className="space-y-3 max-h-52 overflow-y-auto mb-4">
                {(comments[selectedArtist.artworks[selectedIndex]] || []).map((c, idx) => (
                  <div key={idx} className="bg-gray-100 rounded-lg p-3 text-sm text-gray-700">
                    <strong>{["Aarohi", "Riya", "Kabir", "Vihaan", "Meera", "Ananya", "Sara"][idx % 7]}</strong>: {c}
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={commentText[selectedArtist.artworks[selectedIndex]] || ""}
                  onChange={(e) =>
                    setCommentText((prev) => ({
                      ...prev,
                      [selectedArtist.artworks[selectedIndex]]: e.target.value,
                    }))
                  }
                  className="flex-1 border rounded-lg px-3 py-2 focus:ring focus:ring-indigo-300 outline-none"
                />
                <button
                  onClick={() => handleCommentSubmit(selectedArtist.artworks[selectedIndex])}
                  className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600"
                >
                  Post
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Artists;