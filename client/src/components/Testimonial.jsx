import React from "react";
import Title from "./Title";
import StarRatings from "./StarRatings";
import { assets } from "../assets/assets";

const indianTestimonials = [
  {
    id: 1,
    name: "Rahul Mehta",
    image: assets.user1,
    address: "Mumbai, Maharashtra",
    review:
      "QuickRent made my business trip smooth and stress-free. The hotel was clean, modern and exactly as shown online. Highly reliable service!",
  },
  {
    id: 2,
    name: "Aditi Sharma",
    image: assets.user2,
    address: "Bengaluru, Karnataka",
    review:
      "Loved the quick booking experience! Got an amazing stay for the weekend with zero hassle. QuickRent is now my go-to app.",
  },
  {
    id: 3,
    name: "Sanjay Patel",
    image: assets.user3,
    address: "Ahmedabad, Gujarat",
    review:
      "Very easy to use and the price transparency is great. The stay was comfortable and the staff were extremely polite.",
  },
  {
    id: 4,
    name: "Neha Verma",
    image: assets.user4,
    address: "Delhi NCR",
    review:
      "Beautiful rooms and smooth check-in process. QuickRent recommended exactly what I needed. Totally satisfied!",
  },
];

const Testimonial = () => {
  return (
    <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 pt-20 pb-30">
      <Title
        title="What Our Guests Say"
        subTitle="Real experiences from travellers across India who trust QuickRent."
      />

      <div className="flex flex-wrap items-center justify-center gap-6 mt-14">
        {indianTestimonials.map((t) => (
          <div
            key={t.id}
            className="bg-white p-6 rounded-xl shadow-md w-80 hover:shadow-lg transition-all"
          >
            {/* USER INFO */}
            <div className="flex items-center gap-3">
              <img
                className="w-12 h-12 rounded-full object-cover"
                src={t.image}
                alt={t.name}
              />
              <div>
                <p className="font-playfair text-lg font-medium">{t.name}</p>
                <p className="text-gray-500 text-sm">{t.address}</p>
              </div>
            </div>

            {/* RATING */}
            <div className="flex items-center gap-1 mt-4">
              <StarRatings rating={5} />
            </div>

            {/* REVIEW */}
            <p className="text-gray-600 mt-4 text-sm leading-relaxed">
              “{t.review}”
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
