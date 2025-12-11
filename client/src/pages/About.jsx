// src/pages/About.jsx
import React from "react";
import { assets, roomsDummyData, userDummyData } from "../assets/assets";
import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();
  const picks = roomsDummyData.slice(0, 4);

  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* HERO: minimal + premium split */}
      <section className="bg-gradient-to-br from-slate-50 to-white py-16">
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2">
            <img src={assets.logo} alt="Quick Rent" className="h-10 mb-4" />
            <h1 className="text-3xl md:text-4xl font-playfair font-semibold">
              Quick Rent — curated stays, effortless bookings
            </h1>
            <p className="mt-3 text-gray-600 max-w-xl leading-relaxed">
              Simple, honest hotel reservations — handpicked properties, transparent pricing,
              and a friction-free booking experience so you can focus on the trip.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => navigate("/rooms")}
                className="px-5 py-2 rounded-md bg-slate-900 text-white"
              >
                Browse Hotels
              </button>
              <button
                onClick={() => navigate("/my-bookings")}
                className="px-5 py-2 rounded-md border border-gray-200"
              >
                My Bookings
              </button>
            </div>
          </div>

          <div className="md:w-1/2 flex justify-center">
            <div className="w-full max-w-md rounded-xl overflow-hidden shadow-lg">
              <img
                src={assets.regImage}
                alt="Quick Rent"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* VALUES: premium cards but compact */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-10">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-xl shadow-sm">
            <h3 className="font-semibold">Curated Stays</h3>
            <p className="mt-2 text-sm text-gray-500">We shortlist quality properties you can rely on.</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm">
            <h3 className="font-semibold">Transparent Pricing</h3>
            <p className="mt-2 text-sm text-gray-500">Clear nightly rates, no hidden surprises.</p>
          </div>
          <div className="bg-white p-5 rounded-xl shadow-sm">
            <h3 className="font-semibold">Local Support</h3>
            <p className="mt-2 text-sm text-gray-500">Quick help from hosts and our team when needed.</p>
          </div>
        </div>
      </section>

      {/* STORY + FOUNDER: human, short */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-playfair font-semibold">Our story</h2>
            <p className="mt-3 text-gray-600">
              Quick Rent started to solve a simple problem: make booking a hotel painless.
              We began small, worked with trusted hosts, and iterated quickly. The result is a
              focused product that helps travellers find the right stay — fast.
            </p>
            <blockquote className="mt-4 text-sm text-gray-500 border-l-2 pl-4 italic">
              “Book with confidence. Travel with joy.” — the team
            </blockquote>
          </div>

          <div className="flex items-center gap-4">
            <img
              src={userDummyData.image}
              alt={userDummyData.username}
              className="w-16 h-16 rounded-full object-cover shadow"
            />
            <div>
              <div className="font-medium">{userDummyData.username}</div>
              <div className="text-sm text-gray-500">Founder</div>
              <p className="text-sm text-gray-500 mt-2">Host partner and product lead — focused on practical, useful features.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PICKS: small strip (minimal) */}
      <section className="border-t">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-8">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Featured properties</h3>
            <button onClick={() => navigate("/rooms")} className="text-sm underline">View all</button>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {picks.map((r) => (
              <article
                key={r._id}
                onClick={() => navigate(`/rooms/${r._id}`)}
                className="cursor-pointer bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
              >
                <img src={r.images[0]} alt={r.hotel?.name} className="w-full h-32 object-cover" />
                <div className="p-3">
                  <div className="font-medium text-sm">{r.hotel?.name}</div>
                  <div className="text-xs text-gray-500 mt-1">{r.hotel?.city} · ₹{r.pricePerNight}/night</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA: short and clear */}
      <section className="bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-lg font-semibold">Ready to book your next stay?</h4>
            <p className="text-sm text-gray-600 mt-1">Fast, honest, and dependable reservations across our properties.</p>
          </div>
          <div>
            <button onClick={() => navigate("/rooms")} className="px-5 py-2 rounded-md bg-slate-900 text-white">Browse Hotels</button>
          </div>
        </div>
      </section>

      {/* FOOTER (minimal) */}
      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-6 text-xs text-gray-500 flex items-center justify-between">
          <div>© {new Date().getFullYear()} Quick Rent</div>
          <div className="flex items-center gap-3">
            <img src={assets.instagramIcon} alt="ig" className="h-4" />
            <img src={assets.facebookIcon} alt="fb" className="h-4" />
            <img src={assets.twitterIcon} alt="tw" className="h-4" />
          </div>
        </div>
      </footer>
    </main>
  );
}
