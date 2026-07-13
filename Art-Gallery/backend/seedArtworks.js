const mongoose = require("mongoose");
const Artwork = require("./models/Artwork");

mongoose.connect("mongodb://127.0.0.1:27017/artgallery", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const artworks = [
  { title: "Sunset Dreams", artist: "Bhaskar", description: "Soft orange skies melt into the horizon, capturing the warmth and calm of a perfect evening.", image: "https://media.istockphoto.com/id/941893050/photo/colorful-oil-painting-on-canvas-texture.jpg?s=612x612&w=0&k=20&c=d9dX3jxTigx7PsmMuNnIMwnok-mT23kjjKAiapLAljk=" },
  { title: "Golden Fields", artist: "Dolly Raj", description: "Endless meadows basking in the golden glow of sunlight — a scene of rustic serenity and hope.", image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&w=600" },
  { title: "Ocean Whispers", artist: "Utkarsh Raj", description: "Gentle waves sing their eternal song to the shore, whispering stories of distant lands.", image: "https://plus.unsplash.com/premium_photo-1723207840887-fecd6cfe5b17?auto=format&fit=crop&w=600" },
  { title: "Forest Light", artist: "Kishan Raj", description: "Sunbeams pierce through lush greenery, painting the forest floor with light and life.", image: "https://images.unsplash.com/photo-1688589011009-7951556eb63b?auto=format&fit=crop&w=600" },
  { title: "Mystic Mountains", artist: "Khushi", description: "Majestic peaks disappear into clouds, symbolizing mystery, strength, and peace.", image: "https://images.unsplash.com/photo-1710974269621-a26223f9449e?auto=format&fit=crop&w=600" },
  { title: "Desert Mirage", artist: "Julie", description: "Golden dunes stretch endlessly, reflecting the illusion of beauty in vast solitude.", image: "https://images.unsplash.com/photo-1556634202-129a046351c0?auto=format&fit=crop&w=600" },
  { title: "Calm Horizon", artist: "Archana", description: "A tranquil meeting of sea and sky — where endless peace and reflection coexist.", image: "https://images.unsplash.com/photo-1741722603775-93e0b3430246?auto=format&fit=crop&w=600" },
  { title: "The Blue Silence", artist: "Mona", description: "The soft ripples of still waters reflect serenity, symbolizing the quiet beauty of peace.", image: "https://images.unsplash.com/photo-1706510572876-80942ee5e536?auto=format&fit=crop&w=600" },
  { title: "Wild Beauty", artist: "Arjun Das", description: "An untamed portrait of nature’s bold spirit, alive with motion and raw emotion.", image: "https://images.unsplash.com/photo-1739387137609-95d1d95952f4?auto=format&fit=crop&w=600" },
  { title: "City Glow", artist: "Rohit Mehta", description: "Neon reflections bring the city to life — a blend of chaos, light, and modern art.", image: "https://images.unsplash.com/photo-1761670790638-671579b87ea3?auto=format&fit=crop&w=600" },
  { title: "Abstract Motion", artist: "Sia Kapoor", description: "Swirls of color in motion — an artistic dance that represents energy and imagination.", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=600" },
  { title: "Golden Coast", artist: "Sneha Rai", description: "Where waves meet light — a breathtaking coastal scene glowing in gold.", image: "https://images.unsplash.com/photo-1578926375605-eaf7559b1458?auto=format&fit=crop&w=600" },
  { title: "Waves of Time", artist: "Manish Rao", description: "Rolling waves reflect the passage of time, ever-moving yet forever constant.", image: "https://plus.unsplash.com/premium_photo-1664438942214-fee803f245b5?auto=format&fit=crop&w=600" },
  { title: "Northern Lights", artist: "Aarav Singh", description: "Dancing colors across the polar sky — a celestial performance of nature’s finest light.", image: "https://images.unsplash.com/photo-1599894019794-50339c9ad89c?auto=format&fit=crop&w=600" },
  { title: "Foggy Morning", artist: "Priya Desai", description: "Mist veils the landscape in mystery, capturing the calm before a new day begins.", image: "https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?auto=format&fit=crop&w=600" },
  { title: "Color Splash", artist: "Neha Sharma", description: "A burst of vivid hues that ignite the senses — where chaos turns into creative brilliance.", image: "https://images.unsplash.com/photo-1501472312651-726afe119ff1?auto=format&fit=crop&w=600" },
  { title: "Ice Peak", artist: "Ankit Verma", description: "Frozen summits under a pale sky — symbolizing endurance, clarity, and resilience.", image: "https://plus.unsplash.com/premium_photo-1674599005003-0117de455e95?auto=format&fit=crop&w=600" },
  { title: "Serene Valley", artist: "Sneha Rai", description: "A tranquil valley kissed by fog — the gentle balance of stillness and beauty.", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600" },
  { title: "Silent Dunes", artist: "Ramesh Gupta", description: "Endless dunes whisper stories of wind and time under the vast desert sun.", image: "https://images.unsplash.com/photo-1762115331561-cb99220ab80e?auto=format&fit=crop&w=600" },
  { title: "Dreamy Skies", artist: "Tiwari", description: "Soft pink clouds and golden rays — a dreamy vision painted across the heavens.", image: "https://images.unsplash.com/photo-1641237857047-5af1e1dec375?auto=format&fit=crop&w=600" },
  { title: "Evening Calm", artist: "Shreya Nair", description: "The last rays of sunlight fall gently, capturing the peaceful embrace of twilight.", image: "https://images.unsplash.com/photo-1762236091427-ea4b3edfce09?auto=format&fit=crop&w=600" },
  { title: "Autumn Path", artist: "Anjali Kumar", description: "Golden leaves carpet the path — a journey through nostalgia and quiet reflection.", image: "https://plus.unsplash.com/premium_photo-1745148284884-da318ea57043?auto=format&fit=crop&w=600" },
  { title: "Soft Hues", artist: "Rohini Das", description: "Pastel skies blend softly with nature — a poetic vision of warmth and elegance.", image: "https://images.unsplash.com/photo-1562447141-5ab151b2638f?auto=format&fit=crop&w=600" },
  { title: "Frozen Wonder", artist: "Karan Mehta", description: "Icy stillness meets glowing light — an enchanting mix of chill and charm.", image: "https://images.unsplash.com/photo-1744731119701-274ef843a676?auto=format&fit=crop&w=600" },
  { title: "Mystery Woods", artist: "Harshita Singh", description: "Deep within the woods lies a secret world — silent, powerful, and full of life.", image: "https://media.istockphoto.com/id/2235216125/photo/a-magical-tree.jpg?s=1024x1024&w=is&k=20&c=o9G1nc-kchKvzxFbF3sMuxTT6i8RZqZjuR8B83SNLIg" }
];

Artwork.insertMany(artworks)
  .then(() => {
    console.log("All 25 artworks inserted successfully!");
    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("Error inserting artworks:", err);
  });


//   Tum yeh script chalaogi → yeh MongoDB me 25 sample artworks add kar dega.
// Baad me frontend me gallery banana easy ho jayega.

