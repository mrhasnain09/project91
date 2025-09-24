"use client";
import React, { useState } from "react";

const BooksHomePage: React.FC = () => {
  const [page, setPage] = useState<"home" | "contact">("home");

  return (
    <div className="min-h-screen bg-gradient-to-r from-black to-blue-500 text-white flex flex-col animate-fadeIn">

      {/* Header */}
      <header className="flex justify-end gap-6 py-6 px-8 bg-black/40 backdrop-blur-md shadow-md fixed w-full top-0 z-50">
        <button
          className={`px-5 py-2 rounded-lg font-semibold hover:bg-white/20 transition ${
            page === "home" ? "bg-white/30" : ""
          }`}
          onClick={() => setPage("home")}
        >
          Home
        </button>
        <button
          className={`px-5 py-2 rounded-lg font-semibold hover:bg-white/20 transition ${
            page === "contact" ? "bg-white/30" : ""
          }`}
          onClick={() => setPage("contact")}
        >
          Contact
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-32 md:px-20 space-y-8">

        {/* Home Page */}
        {page === "home" && (
          <>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-bounce">
              Welcome to BookVerse
            </h1>
            <p className="text-lg md:text-xl mb-6 max-w-3xl animate-fadeIn">
              Discover thousands of amazing books, read reviews, and explore new worlds. 
              Your next favorite read is just a click away!
            </p>
            <button className="bg-white text-red-600 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-red-100 transition duration-300 animate-pulse">
              Read Now
            </button>
          </>
        )}

        {/* Contact Page */}
        {page === "contact" && (
          <>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-bounce">
              Contact Us
            </h1>
            <p className="text-lg md:text-xl mb-4 max-w-3xl animate-fadeIn">
              Have questions or need assistance? Reach out to us and we'll help you find your next great read.
            </p>
            <p className="text-lg md:text-xl max-w-3xl animate-fadeIn">
              <strong>Email:</strong> support@bookverse.com
            </p>
            <p className="text-lg md:text-xl max-w-3xl animate-fadeIn">
              <strong>Phone:</strong> +92 300 9876543
            </p>
            <button className="mt-6 bg-white text-blue-600 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-blue-100 transition duration-300 animate-pulse">
              Contact Now
            </button>
          </>
        )}
      </main>
    </div>
  );
};

export default BooksHomePage;
