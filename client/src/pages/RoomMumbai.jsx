import React, { useState, useEffect } from "react";
// 1. IMPORT useParams from react-router-dom
import { useNavigate, useParams } from "react-router-dom"; 

import {
  assets,
  roomsDummyData,
  facilityIcons,
  roomCommonData,
} from "../assets/assets";
import StarRatings from "../components/StarRatings";

const RoomMumbai = () => {
  const navigate = useNavigate();
  // 2. USE useParams to get the dynamic 'id' from the URL path
  const { id } = useParams();

  const [room, setRoom] = useState(null);
  const [mainImage, setMainImage] = useState(null);

  useEffect(() => {
    // 3. USE the 'id' to find the specific room in the dummy data
    const foundRoom = roomsDummyData.find(r => r._id === id); 

    if (foundRoom) {
      setRoom(foundRoom);
      setMainImage(foundRoom?.images?.[0] ?? assets.regImage);
    } else {
      // This handles the "room not found" scenario.
      setRoom(null); 
    }
  }, [id]); // Re-run effect when the 'id' parameter changes

  if (!room) {
    // Display a "not found" message if the ID exists but the data is missing
    if (id) {
        return (
            <div className="py-28 px-4 md:px-16 bg-slate-50 min-h-screen flex flex-col items-center justify-center">
                <h1 className="text-2xl font-playfair">Room Not Found</h1>
                <p className="text-gray-500 mt-2">Could not find a room with ID: {id}</p>
                <button 
                  onClick={() => navigate("/rooms")}
                  className="mt-4 px-4 py-2 rounded bg-slate-900 text-white"
                >
                  Back to All Rooms
                </button>
            </div>
        );
    }
    // Fallback for when ID is not even present (shouldn't happen with correct routing)
    return null; 
  }

  return (
    <div className="py-28 px-4 md:px-16 bg-slate-50 min-h-screen">

      {/* Header */}
      <div className="flex items-start gap-4 mb-4">
        <button onClick={() => navigate(-1)} className="px-3 py-1 rounded border text-sm">
          ← Back
        </button>

        <h1 className="text-3xl md:text-4xl font-playfair">
          {room.hotel?.name}
          <span className="font-inter text-sm ml-2 text-gray-500">
            — {room.roomType}
          </span>
        </h1>
      </div>

      {/* Rating & address */}
      <div className="flex items-center gap-4">
        <StarRatings />
        <span className="text-sm text-gray-600">200+ reviews</span>

        <div className="flex items-center gap-2 text-gray-500 ml-4">
          <img src={assets.locationIcon} className="h-4" />
          <span className="text-sm">{room.hotel?.address}</span>
        </div>
      </div>

      {/* Images */}
      <div className="flex flex-col lg:flex-row gap-6 mt-6">
        <img
          src={mainImage}
          className="w-full lg:w-1/2 rounded-xl shadow-lg object-cover h-80"
        />

        <div className="grid grid-cols-2 gap-4 lg:w-1/2">
          {(room.images ?? []).map((img, i) => (
            <img
              key={i}
              src={img}
              onClick={() => setMainImage(img)}
              className={`w-full h-32 rounded-xl object-cover cursor-pointer ${
                img === mainImage ? "ring-2 ring-orange-500" : ""
              }`}
            />
          ))}
        </div>
      </div>

      {/* Basic Details */}
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold font-playfair">About this room</h2>
          <p className="mt-3 text-gray-600">
            {room.roomType} at <b>{room.hotel?.name}</b> located in {room.hotel?.city}.
          </p>

          <h3 className="font-medium mt-6">Amenities</h3>
          <div className="flex flex-wrap gap-3 mt-3">
            {(room.amenities ?? []).map((a, i) => (
              <div key={i} className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg shadow-sm">
                <img src={facilityIcons[a]} className="w-5 h-5" />
                <span className="text-sm">{a}</span>
              </div>
            ))}
          </div>

          <h3 className="font-medium mt-8">Host</h3>
          <div className="flex items-center gap-3 mt-3">
            <img src={room.hotel?.owner?.image ?? assets.regImage} className="w-12 h-12 rounded-full" />
            <div>
              <div className="font-medium">{room.hotel?.name}</div>
              <div className="text-sm text-gray-500">{room.hotel?.contact}</div>
            </div>
          </div>
        </div>

        {/* Booking Card */}
        <aside className="bg-white p-5 rounded-xl shadow-md">
          <p className="text-sm text-gray-500">Price per night</p>
          <p className="text-2xl font-bold mt-1">₹{room.pricePerNight}</p>

          <button
            onClick={() => alert("Booking flow here")}
            className="w-full mt-4 px-4 py-2 bg-slate-900 text-white rounded"
          >
            Check Availability
          </button>

          <button
            onClick={() => alert("Contact: " + room.hotel?.contact)}
            className="w-full mt-4 px-4 py-2 border rounded"
          >
            Contact Host
          </button>
        </aside>
      </div>
    </div>
  );
};

export default RoomMumbai;