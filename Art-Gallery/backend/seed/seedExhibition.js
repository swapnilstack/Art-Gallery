const mongoose = require("mongoose");
const Exhibition = require("../models/Exhibition");

mongoose.connect("mongodb://127.0.0.1:27017/artgallery");

const exhibitions = [
  {
    name: "Whispers of Nature",
    category: "Nature",
    date: "2025-12-05",
    location: "National Art Museum, Delhi, India",
    coordinates: "28.6139,77.209",
    cover: "https://media.istockphoto.com/id/139689821/photo/background-seasonal-ii.jpg?s=1024x1024&w=is&k=20&c=GD4nCkU86LxZl_k9susHTbBQb25g8yQyn2YJMNvMPfA=",
    description: "Experience the harmony of forests, rivers, and the earth through immersive art.",
    gallery: [
      "https://media.istockphoto.com/id/682725144/vector/watercolor-painting-of-leaf-and-flowers-seamless-pattern.jpg?s=1024x1024&w=is&k=20&c=qokqhIfhNOeP0_OAd4MgzDKtlB--jyiWswNlhU0b1rw=",
      "https://media.istockphoto.com/id/1141154784/vector/abstract-floral-ornament-with-texture-of-dark-red-and-golden-colors-over-a-black-color.jpg?s=1024x1024&w=is&k=20&c=W30Our-T1s-Wwg_nsID4iN6zszVAKFFFkaTk71bAqps=",
      "https://media.istockphoto.com/id/1331124065/vector/mystic-skull-vintage-seamless-pattern-moth-death-fern-texture.jpg?s=1024x1024&w=is&k=20&c=MjFlBbIjxI1Vhs3TvcS39ApLcIo6V3ifwbCUlDsV9pQ=",
      "https://media.istockphoto.com/id/475067348/vector/floral-background-with-flowers-of-poppy.jpg?s=1024x1024&w=is&k=20&c=7I7-I0ZFriK71tIpsvXVK5huySITD7n5C9djKUqol64=",
    ],
  },
  {
  
      name: "Canvas of Seasons",
      category: "Nature",
      date: "2026-01-10",
      location: "Greenwood Art Studio, Shimla, India",
      coordinates: "31.1048,77.1734",
      cover: "https://media.istockphoto.com/id/1267541466/vector/oil-painting-landscape-beautiful-river.jpg?s=1024x1024&w=is&k=20&c=JZB3_6_hQJvr-icCQuG9hHAp30YoPAtzypFS2_mj49c=",
      description: "A vibrant visual representation of spring, monsoon, autumn, and winter.",
      gallery: [
        "https://media.istockphoto.com/id/1336927514/vector/rural-sunset-winter-landscape-oil-painting.jpg?s=612x612&w=0&k=20&c=ZEIrgxjS6XaJFmtYWAkd9zpFWfy1Eyh0mHOeRFIhODs=",
        "https://media.istockphoto.com/id/1269102152/vector/painting-seascape-sea-wave.jpg?s=612x612&w=0&k=20&c=xLi7PiHQ4N1HZuEpklN3O1F1VjZeHgt4HRu24gSKcAU=",
        "https://media.istockphoto.com/id/1498358613/vector/art-painting-of-santa-cruz-del-valle-village-spain.jpg?s=612x612&w=0&k=20&c=0z1bkU-JGSVtJaJ3JyAs43rK3dcQJfmh7IxZWdZP9VY=",
      ],
    },
  
  {
    name: "Colors of Life",
    category: "Modern",
    date: "2025-11-15",
    location: "Art Gallery, Mumbai, India",
    coordinates: "19.076,72.8777",
    cover: "https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=",
    description: "Exploring emotions through contemporary color play.",
    gallery: [
      "https://media.istockphoto.com/id/480849669/photo/small-girl-playing-with-colors.jpg?s=1024x1024&w=is&k=20&c=K1ys-TJxUUwBHnjn6bDZGaxI0-jOt3RS1c1kyensEYQ=",
      "https://media.istockphoto.com/id/1481998602/vector/modern-colorful-grunge-textures-and-patterns-vector.jpg?s=1024x1024&w=is&k=20&c=sBXPShNAcJdUu-NO4QXKNuOb71d1-kfpW1CI0JN12N4=",
      "https://media.istockphoto.com/id/176828272/photo/green-and-red-splatters-on-dark-background.jpg?s=1024x1024&w=is&k=20&c=1kJyy8HoNT_qVG8DBnnnxlmAWEaahxMT20pmGEghyL4=",
    ],
  },
  {
    name: "Abstract Waves",
    category: "Modern",
    date: "2026-02-02",
    location: "Studio21, Kolkata, India",
    coordinates: "22.5726,88.3639",
    cover: "https://media.istockphoto.com/id/2167414412/photo/magical-world-colorful-abstract-fantasy-background-surreal-dreamy-landscape-3d-illustration.jpg?s=612x612&w=0&k=20&c=jGj5YhsJ46rUQCfh6WPbOMkcgFPv1UjYiuQFKmXTK9I=",
    description: "A journey through human emotion via abstract expressionism.",
    gallery: [
      "https://media.istockphoto.com/id/1326440198/vector/colorful-sound-waves-audio-signal-wave-color-gradient-music-waveforms-and-digital-studio.jpg?s=612x612&w=0&k=20&c=FYR01dLl9KCHUKD7_zPWyI1NinJ0SGExkVyEhIZ5FfU=",
      "https://media.istockphoto.com/id/1444916714/photo/honeycomb-network-concept-data-transfer-digital-technological-background-3d-rendering.jpg?s=612x612&w=0&k=20&c=WJuEFeJUzSCBrCSexMLBQ0tVjnPCS7igLn_V9vqn0tw=",
    ],
  },

  {
    name: "Urban Dreams",
    category: "Urban",
    date: "2026-03-05",
    location: "Art Hub, Bangalore, India",
    coordinates: "12.9716,77.5946",
    cover: "https://media.istockphoto.com/id/926810298/photo/new-york-city-mind-state-concept-image.jpg?s=612x612&w=0&k=20&c=eie7mpMPdVkCv_ImTvZBE54KbbUYyUa4fMgSVGqBEB0=",
    description: "Cityscapes, neon lights, and the pulse of modern life.",
    gallery: [
      "https://media.istockphoto.com/id/1133239812/photo/monochrome-blurred-motion-view-of-the-cyclist-in-the-street.jpg?s=612x612&w=0&k=20&c=Na_Ua3vY-pxtBsW72LXS4XMOi1vFbEj7kpa7CseFf1k=",
      "https://media.istockphoto.com/id/1267297109/vector/starry-sky-magic-night-in-the-east-fairytale-arabic-landscape-with-traditional-mud-houses.jpg?s=612x612&w=0&k=20&c=lZeIvOOYNWVxNR59h4uIUuX-VM8l-12tovCTvDWF-3w=",
      "https://media.istockphoto.com/id/926810268/photo/new-york-city-mind-state-concept-image.jpg?s=612x612&w=0&k=20&c=8fLycBQEyorf7wqvVfO40-0PEUBZJ0X5rjU1o1oCsjQ=",
    ],
  },

  {
    name: "Neon Nights",
    category: "Urban",
    date: "2026-04-20",
    location: "Skyline Art Hall, Hyderabad, India",
    coordinates: "17.385,78.4867",
    cover: "https://media.istockphoto.com/id/1090542902/vector/vector-bright-banner-neon-gallery-colorful-light-font.jpg?s=612x612&w=0&k=20&c=FAsqS6lAtJmh70d9uWDYj2q9O_osIGUL5cQLCXgW_nA=",
    description: "Digital art meets neon vibrancy — a futuristic city glow.",
    gallery: [
      "https://media.istockphoto.com/id/589539798/photo/close-up-color-uv-portrait.jpg?s=1024x1024&w=is&k=20&c=eTs5yIILoJF3RXX4iC8YEJ_0TpU-bAkyCnOIQ-J6Mvg=",
      "https://media.istockphoto.com/id/1256460473/vector/neon-signs-in-hong-kong.jpg?s=1024x1024&w=is&k=20&c=jrA4IUJS2tjMbsZW_L9UWi2Jx3IPr2oBeXYKIAJHeRk=",
    ],
  },

  {
    name: "Faces of Humanity",
    category: "Portraits",
    date: "2026-05-15",
    location: "Portrait Studio, Pune, India",
    coordinates: "18.5204,73.8567",
    cover: "https://media.istockphoto.com/id/2121029847/vector/large-group-of-diverse-people-with-thoughts.jpg?s=612x612&w=0&k=20&c=2_m-g0deYcuB9gGhEufdY0jeERl3pKjvUp6fAuCGDmc=",
    description: "Capturing emotions, culture, and human diversity through portraits.",
    gallery: [
      "https://media.istockphoto.com/id/1488271889/vector/couple-communication-subconscious-mind-thoughts-connection.jpg?s=612x612&w=0&k=20&c=OaMpAE6JagPARHyUlZQl6FLU_W8-zD7oP605JiFFMig=",
      "https://media.istockphoto.com/id/165907618/vector/mens-face-sketch.jpg?s=612x612&w=0&k=20&c=wwz6xglLmGVvRjLsLimw8zpQU7jhKwY8O2DIFeQQsuQ=",
      "https://media.istockphoto.com/id/1278802867/vector/happy-couple.jpg?s=612x612&w=0&k=20&c=9TbCtKsutpu8GlmL37m26Xa-pTUgDGqLfNO1GiBU-jg=",
    ],
  }
];
async function seed() {
  try {
    await Exhibition.deleteMany({});
    await Exhibition.insertMany(exhibitions);
    console.log("✅ All exhibitions + images inserted successfully");
    mongoose.connection.close();
  } catch (err) {
    console.error(err);
  }
}

seed();
