import React, { useState } from "react";
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, X } from "lucide-react";

const Contact = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Submit Handler (Backend API)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      alert("Please fill all fields!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Message Sent Successfully!");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        alert(data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  // Team Images
  const team = [
    {
      name: "Aarav Singh",
      role: "Creative Director",
      img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500&q=80",
    },
    {
      name: "Dolly Kumari",
      role: "Founder & Designer",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&q=80",
    },
    {
      name: "Riya Mehta",
      role: "Curator & Artist",
      img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500&q=80",
    },
  ];

  return (
    <div
      style={{
        backgroundImage:
          "url('https://plus.unsplash.com/premium_photo-1723676960974-fee3ac541307?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        width: "100%",
      }}
      className="text-gray-800"
    >
      <div className="min-h-screen">

        {/* Hero Section */}
        <section className="text-center py-20 bg-white/50 rounded-b-3xl shadow-md">
          <h1 className="text-5xl font-bold mb-4 text-gray-900 tracking-tight">
            Get in Touch 🎨
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Have questions, collaboration ideas, or want to exhibit your art?  
            We'd love to hear from you!
          </p>
        </section>

        {/* Contact Form + Info */}
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">

          {/* Contact Form */}
          <div className="bg-white/90 backdrop-blur-md shadow-xl rounded-2xl p-8 border border-gray-200 hover:shadow-2xl transition duration-300">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-b pb-3">
              Send a Message
            </h2>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  placeholder="Write your message..."
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400 outline-none resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 rounded-lg shadow-md hover:opacity-90 transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white/90 backdrop-blur-md shadow-xl rounded-2xl p-8 border border-gray-200">
              <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-b pb-3">
                Contact Info
              </h2>

              <div className="space-y-4">
                <p className="flex items-center text-gray-700">
                  <MapPin className="w-5 h-5 mr-3 text-purple-700" />
                  Patna, Bihar, India
                </p>
                <p className="flex items-center text-gray-700">
                  <Phone className="w-5 h-5 mr-3 text-purple-700" />
                  +91 98765 43210
                </p>
                <p className="flex items-center text-gray-700">
                  <Mail className="w-5 h-5 mr-3 text-purple-700" />
                  contact@artgallery.com
                </p>
              </div>

              {/* Social Icons */}
              <div className="flex space-x-6 mt-6">
                <a
    href="https://instagram.com/YOUR_USERNAME"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Instagram className="w-6 h-6 text-gray-700 hover:text-pink-600 cursor-pointer" />
  </a>

  <a
    href="https://facebook.com/YOUR_USERNAME"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Facebook className="w-6 h-6 text-gray-700 hover:text-blue-600 cursor-pointer" />
  </a>

  <a
    href="https://twitter.com/YOUR_USERNAME"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Twitter className="w-6 h-6 text-gray-700 hover:text-purple-600 cursor-pointer" />
  </a>

              </div>
            </div>

            {/* Google Map (Correct Full Embed) */}
            <div className="overflow-hidden rounded-2xl shadow-lg border border-gray-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28794.90286103631!2d85.0755!3d25.5941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed585b40b7ae2d%3A0x91cbf09c2f1da5af!2sPatna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1704379123456!5m2!1sen!2sin"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <section className="py-20 bg-white/40 backdrop-blur-sm text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">
            Our Creative Minds
          </h2>

          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-6">
            {team.map((member, index) => (
              <div
                key={index}
                className="group cursor-pointer"
                onClick={() => setSelectedImage(member.img)}
              >
                <div className="relative w-48 h-48 mx-auto rounded-full overflow-hidden shadow-lg border-4 border-white group-hover:scale-105 transition duration-300">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold mt-4 text-gray-800">
                  {member.name}
                </h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>

          {/* Lightbox */}
          {selectedImage && (
            <div
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
            >
              <div className="relative">
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 text-white hover:text-gray-300"
                >
                  <X className="w-8 h-8" />
                </button>
                <img
                  src={selectedImage}
                  alt="Enlarged"
                  className="max-h-[80vh] max-w-[90vw] rounded-2xl shadow-2xl border border-gray-200"
                />
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Contact;
