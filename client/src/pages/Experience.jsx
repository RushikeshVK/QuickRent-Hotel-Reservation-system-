import React from "react";
// import { assets } from "../assets/assets"; // remove if unused
// import { useNavigate } from "react-router-dom";
import ExclusiveOffers from "../components/ExclusiveOffers";
import Testimonial from "../components/Testimonial";
import NewsLetter from "../components/NewsLetter";

const Experience = () => {
  // const navigate = useNavigate();

  return (
    <main className="min-h-screen pt-28 bg-white">
      
      {/* 1. EXPERIENCE HERO SECTION (Custom Header) */}
      <section
  className="relative h-[50vh] min-h-[400px] flex items-center justify-center text-white rounded-b-[40px] shadow-lg"
  style={{
    backgroundImage:
      "linear-gradient(rgba(30,80,120,0.55), rgba(30,80,120,0.55)), url(https://images.unsplash.com/photo-1542125387-c76b701f531f)",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="text-center px-6 z-10 drop-shadow-xl">
    <h1 className="text-4xl md:text-6xl font-playfair font-bold leading-tight">
      Curated Experiences, Unforgettable Moments
    </h1>
    <p className="mt-4 text-lg max-w-2xl mx-auto font-light">
      Discover bespoke tours, local adventures, and exclusive activities designed to enrich your stay.
    </p>
  </div>
</section>



      {/* 2. MAIN CONTENT - Explore Activities (Placeholder Cards) */}
      <section className="py-20 px-6 md:px-16 lg:px-24">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl font-playfair font-semibold">Explore Local Activities</h2>
          <p className="mt-2 text-gray-600">
            From guided historical walks to private cooking classes, find the perfect activity to complement your journey.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all hover:shadow-xl cursor-pointer">
            <img src="https://images.unsplash.com/photo-1517457210948-fe79b633b490" alt="Cooking Class" className="h-48 w-full object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-playfair font-medium">Authentic Indian Cooking Class</h3>
              <p className="text-sm text-gray-500 mt-1">Learn to prepare traditional dishes with a local chef.</p>
              {/* Example: navigate to booking page on click
                  <button onClick={() => navigate('/booking/cooking')} ...> */}
              <button className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-800">Book Now →</button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all hover:shadow-xl cursor-pointer">
            <img src="https://images.unsplash.com/photo-1519782485573-be124e5482e9" alt="City Tour" className="h-48 w-full object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-playfair font-medium">Historical City Walking Tour</h3>
              <p className="text-sm text-gray-500 mt-1">Discover hidden gems and local stories.</p>
              <button className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-800">Book Now →</button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all hover:shadow-xl cursor-pointer">
            <img src="https://images.unsplash.com/photo-1582268153406-8c4d29323c94" alt="Yacht" className="h-48 w-full object-cover"/>
            <div className="p-4">
              <h3 className="text-xl font-playfair font-medium">Private Sunset Yacht Cruise</h3>
              <p className="text-sm text-gray-500 mt-1">Sail along the coast and enjoy a luxurious evening.</p>
              <button className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-800">Book Now →</button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. REUSED COMPONENT: Exclusive Offers (Experience Packages) */}
      <ExclusiveOffers />

      {/* 4. REUSED COMPONENT: Testimonials (Social Proof) */}
      <Testimonial />

      {/* 5. REUSED COMPONENT: NewsLetter (Final CTA) */}
      <NewsLetter />
      
    </main>
  );
};

export default Experience;
