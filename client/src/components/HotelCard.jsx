import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets';

const HotelCard = ({ room }) => {
  return (
    <Link
      to="/rooms"
      onClick={() => scrollTo(0, 0)}
      className="relative max-w-65 w-full rounded-xl overflow-hidden bg-white text-gray-700 shadow-sm hover:shadow-md transition-all"
    >
      {/* Image */}
      <img src={room.images[0]} alt={room.hotel.name} className="w-full h-auto object-cover" />

      {/* Tag */}
      <p className="px-3 py-1 absolute top-3 left-3 text-xs bg-white text-gray-800 font-medium rounded-full shadow">
        India Special
      </p>

      {/* CONTENT */}
      <div className="p-4 pt-5">
        <div className="flex items-center justify-between">
          {/* HOTEL NAME */}
          <p className="font-playfair text-xl font-medium text-gray-900">
            {room.hotel.name}
          </p>

          {/* RATING */}
          <div className="flex items-center gap-1">
            <img src={assets.starIconFilled} alt="star-icon" /> 4.5
          </div>
        </div>

        {/* LOCATION */}
        <div className="flex items-center gap-1 text-sm mt-1">
          <img src={assets.locationIcon} alt="location-icon" className="h-4" />
          <span>{room.hotel.address}</span>
        </div>

        {/* PRICE + BUTTON */}
        <div className="flex items-center justify-between mt-4">
          <p>
            <span className="text-xl text-gray-900">
              ₹{room.pricePerNight.toLocaleString()}/night
            </span>
          </p>

          {/* Book Now also navigates to /rooms */}
          <Link
            to="/rooms"
            onClick={() => scrollTo(0, 0)}
            className="px-4 py-2 text-sm font-medium border border-gray-300 rounded hover:bg-gray-50 transition"
          >
            Book Now
          </Link>
        </div>
      </div>
    </Link>
  );
};

export default HotelCard;
