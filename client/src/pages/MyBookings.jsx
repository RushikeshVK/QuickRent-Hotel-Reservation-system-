import React, { useState } from "react";
import Title from "../components/Title";
import { assets, userBookingsDummyData } from "../assets/assets";

const formatPrice = (price) => "₹" + Number(price).toLocaleString("en-IN");

const hotelNames = [
  "Sea Breeze Residency",
  "Hilltop Heritage Hotel",
  "Cityscape Comfort Inn",
  "Palm View Retreat",
  "Lakeside Grand Resort",
  "Sunrise Plaza Hotel",
];

const roomTypes = [
  "Deluxe AC Room",
  "Premium Suite",
  "Executive Room",
  "Family Studio",
  "Standard Non-AC Room",
  "Luxury King Room",
];

const MyBookings = () => {
  const [bookings, setBookings] = useState(userBookingsDummyData || []);

  const handlePayNow = (id) => {
    setBookings((prev) =>
      prev.map((b) =>
        b._id === id ? { ...b, isPaid: true, paymentStatus: "paid" } : b
      )
    );
  };

  const handleCancel = (id) => {
    setBookings((prev) =>
      prev.map((b) =>
        b._id === id
          ? { ...b, isPaid: false, paymentStatus: "cancelled" }
          : b
      )
    );
  };

  return (
    <div className="py-28 md:pt-32 md:pb-35 px-4 md:px-16 lg:px-24 xl:px-32">
      <Title
        title="My Bookings"
        subTitle="Easily manage your past, current, and upcoming hotel reservations in one place. Plan your trips seamlessly with just a few clicks."
        align="left"
      />

      <div className="max-w-6xl mt-8 w-full text-gray-800">
        {/* header */}
        <div className="hidden md:grid grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 font-medium text-base py-3">
          <div>Hotels</div>
          <div className="text-center">Date & Timings</div>
          <div className="text-center">Payment</div>
        </div>

        {/* bookings */}
        <div className="space-y-6 mt-4">
          {bookings.map((b, index) => {
            const displayHotelName =
              hotelNames[index % hotelNames.length] || b.hotel.name;
            const displayRoomType =
              roomTypes[index % roomTypes.length] || b.room.roomType;

            return (
              <div
                key={b._id}
                className="grid grid-cols-1 md:grid-cols-[3fr_2fr_1fr] w-full border-b border-gray-300 py-6"
              >
                {/* hotel */}
                <div className="flex gap-4 items-start">
                  <img
                    src={b.room.images?.[0]}
                    alt={displayHotelName}
                    className="w-28 h-20 md:w-36 md:h-24 object-cover rounded shadow-sm"
                  />

                  <div>
                    <p className="text-lg font-semibold">
                      {displayHotelName}{" "}
                      <span className="text-sm text-gray-500">
                        ({displayRoomType})
                      </span>
                    </p>

                    <div className="mt-1 text-sm text-gray-500 flex items-center gap-2">
                      <img src={assets.locationIcon} alt="loc" className="w-4" />
                      <span>{b.hotel.address}</span>
                    </div>

                    <div className="mt-1 text-sm text-gray-500 flex items-center gap-2">
                      <img src={assets.guestsIcon} alt="guests" className="w-4" />
                      <span>Guests: {b.guests}</span>
                    </div>

                    <div className="mt-2 text-sm font-medium">
                      {formatPrice(b.totalPrice)}
                    </div>
                  </div>
                </div>

                {/* date & timings */}
                <div className="mt-4 md:mt-0 flex flex-col justify-center text-sm text-gray-700">
                  <div>
                    <div className="text-xs text-gray-500">Check-In</div>
                    <div className="mt-1">
                      {new Date(b.checkIn).toLocaleString()}
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="text-xs text-gray-500">Check-Out</div>
                    <div className="mt-1">
                      {new Date(b.checkOut).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* payment */}
                <div className="mt-4 md:mt-0 flex flex-col items-start md:items-center justify-center gap-3">
                  <div
                    className={`text-sm font-medium ${
                      b.paymentStatus === "paid"
                        ? "text-green-600"
                        : b.paymentStatus === "cancelled"
                        ? "text-gray-500"
                        : "text-red-600"
                    }`}
                  >
                    {b.paymentStatus === "paid"
                      ? "Paid"
                      : b.paymentStatus === "cancelled"
                      ? "Cancelled"
                      : "Unpaid"}
                  </div>

                  {!b.isPaid && b.paymentStatus !== "cancelled" && (
                    <button
                      onClick={() => handlePayNow(b._id)}
                      className="px-3 py-1 text-sm rounded-full border border-gray-300 hover:bg-gray-50"
                    >
                      Pay Now
                    </button>
                  )}

                  {b.paymentStatus !== "cancelled" && (
                    <button
                      onClick={() => handleCancel(b._id)}
                      className="px-3 py-1 text-sm rounded-full border border-red-300 text-red-600 hover:bg-red-50"
                    >
                      Cancel Booking
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {bookings.length === 0 && (
            <div className="text-center text-gray-500 py-12">
              No bookings found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyBookings;
