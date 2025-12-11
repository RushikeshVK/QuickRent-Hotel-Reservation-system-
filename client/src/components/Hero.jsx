import React from "react";
import { assets } from "../assets/assets";
import heroImage from "../assets/heroImage.png"; // keep or replace this file in src/assets

const Hero = () => {
  const cities = [
    "Mumbai",
    "Delhi",
    "Bangalore",
    "Chennai",
    "Kolkata",
    "Pune",
    "Hyderabad",
  ];

  return (
    <section
      aria-label="Hero - Discover hotels"
      className="relative w-full h-screen min-h-[720px] flex items-center"
      style={{
        backgroundImage: `linear-gradient(180deg, rgba(6,8,15,0.35), rgba(6,8,15,0.25)), url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Decorative gradient + subtle noise overlay (for premium feel) */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-black/10 to-black/30"></div>

      <div className="container mx-auto z-10 px-6 md:px-16 lg:px-24 xl:px-32">
        <div className="max-w-4xl text-white">
          <span className="inline-block bg-[#49B9FF]/20 text-[#49B9FF] px-4 py-1 rounded-full text-sm font-medium mt-12">
            The Ultimate Hotel Experience
          </span>

          <h1
            className="mt-6 font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-[56px] leading-tight font-extrabold max-w-3xl"
            style={{ textShadow: "0 6px 30px rgba(2,6,23,0.45)" }}
          >
            Discover your perfect gateway <span className="text-[#49B9FF]">destination</span>
          </h1>

          <p className="mt-4 max-w-xl text-gray-200 text-sm md:text-base">
            Unparalleled luxury and comfort awaits at world-class hotels and resorts.
            Search, compare and book in seconds — your next escape starts here.
          </p>
        </div>

        {/* Glass search card */}
        <div className="mt-8 w-full max-w-4xl">
          <form
            className="backdrop-blur-sm bg-white/10 border border-white/10 rounded-xl p-4 md:p-5 flex flex-col md:flex-row gap-3 md:gap-4 shadow-xl"
            aria-label="Search hotels"
            onSubmit={(e) => e.preventDefault()}
          >
            {/* Destination */}
            <div className="flex-1 min-w-[160px]">
              <label htmlFor="destinationInput" className="flex items-center gap-2 text-xs text-gray-200 mb-1">
                <img src={assets.calenderIcon} alt="" className="h-4 opacity-90" />
                Destination
              </label>
              <input
                list="destinations"
                id="destinationInput"
                type="text"
                className="w-full bg-white/10 placeholder:text-gray-300 text-white rounded-md px-3 py-2 text-sm border border-white/20 outline-none focus:ring-2 focus:ring-[#49B9FF]/40"
                placeholder="City or hotel name"
                aria-label="Destination"
                required
              />
              <datalist id="destinations">
                {cities.map((city, index) => (
                  <option value={city} key={index} />
                ))}
              </datalist>
            </div>

            {/* Check-in */}
            <div className="w-40 min-w-[140px]">
              <label htmlFor="checkIn" className="flex items-center gap-2 text-xs text-gray-200 mb-1">
                <img src={assets.calenderIcon} alt="" className="h-4 opacity-90" />
                Check in
              </label>
              <input
                id="checkIn"
                type="date"
                className="w-full bg-white/10 text-white rounded-md px-3 py-2 text-sm border border-white/20 outline-none focus:ring-2 focus:ring-[#49B9FF]/40"
                aria-label="Check in date"
              />
            </div>

            {/* Check-out */}
            <div className="w-40 min-w-[140px]">
              <label htmlFor="checkOut" className="flex items-center gap-2 text-xs text-gray-200 mb-1">
                <img src={assets.calenderIcon} alt="" className="h-4 opacity-90" />
                Check out
              </label>
              <input
                id="checkOut"
                type="date"
                className="w-full bg-white/10 text-white rounded-md px-3 py-2 text-sm border border-white/20 outline-none focus:ring-2 focus:ring-[#49B9FF]/40"
                aria-label="Check out date"
              />
            </div>

            {/* Guests */}
            <div className="w-28 min-w-[90px]">
              <label htmlFor="guests" className="text-xs text-gray-200 mb-1 block">
                Guests
              </label>
              <input
                id="guests"
                type="number"
                min={1}
                max={10}
                defaultValue={1}
                className="w-full bg-white/10 text-white rounded-md px-3 py-2 text-sm border border-white/20 outline-none focus:ring-2 focus:ring-[#49B9FF]/40"
                aria-label="Number of guests"
              />
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="mt-1 md:mt-0 md:ml-2 inline-flex items-center gap-2 bg-black text-white rounded-md px-4 py-2 text-sm font-medium shadow-2xl hover:scale-[1.01] transition-transform"
              aria-label="Search"
            >
              <img src={assets.searchIcon} alt="search" className="h-4" />
              Search
            </button>
          </form>

          {/* Small helpful tips / quick links */}
          <div className="mt-3 text-sm text-gray-300 flex gap-3 flex-wrap">
            <span>Popular: <button className="text-white/90 underline">Mumbai</button></span>
            <span className="opacity-60">•</span>
            <span>Free cancellation</span>
            <span className="opacity-60">•</span>
            <span>Best price guarantee</span>
          </div>
        </div>
      </div>

      {/* subtle bottom fade for nicer transition to page */}
      <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Hero;
