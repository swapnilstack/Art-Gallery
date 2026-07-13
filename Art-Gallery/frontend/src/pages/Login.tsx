import React, { useState } from "react";
import { motion } from "framer-motion";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem("token", data.token);
        alert("Login Successful!");
        window.location.href = "/";
      } else {
        alert(data.message || "Invalid credentials");
      }
    } catch (error) {
      console.log(error);
      alert("Server error");
    }
  };

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1683833659838-71c2d1232efe?q=80&w=1329&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Login Card */}
      <motion.div
        style={{
          background: "rgba(255, 255, 255, 0.9)",
          padding: 50,
          borderRadius: 30,
          boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
          width: 420,
          maxWidth: "90%",
          zIndex: 10,
        }}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 style={{ textAlign: "center", fontSize: 32, marginBottom: 30 }}>
          Login to Your Account
        </h2>

        <form style={{ display: "flex", flexDirection: "column", gap: 20 }} onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: 14,
              borderRadius: 12,
              border: "1px solid #ccc",
              outline: "none",
            }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              padding: 14,
              borderRadius: 12,
              border: "1px solid #ccc",
              outline: "none",
            }}
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: 14,
              borderRadius: 12,
              border: "none",
              background: "linear-gradient(to right, #ff6b6b, #f06595)",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Login
          </motion.button>
        </form>

        <p style={{ textAlign: "center", marginTop: 25 }}>
          Don’t have an account?{" "}
          <a href="/signup" style={{ color: "#f06595", fontWeight: "bold" }}>
            Sign Up
          </a>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
