import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { assets } from "../assets/assets";

function RoomDetails() {
  
  const { id } = useParams();
  const navigate = useNavigate();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        // If you fetch from API:
        // const res = await axios.get(`/api/rooms/${id}`);
        // const data = res.data;
        //
        // If you use local dummy data, adapt:
        // const data = roomsDummyData.find(r => r._id === id);

        // Example (replace with your data source):
        const data = await (async () => {
          // simulate fetch (replace with real fetch)
          // return roomsDummyData.find(r => r._id === id) || null;
          return null;
        })();

        if (!mounted) return;
        if (!data) {
          setRoom(null);
          setError("Room not found");
        } else {
          setRoom(data);
        }
      } catch (err) {
        if (!mounted) return;
        console.error(err);
        setError("Failed to load room");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    if (id) load();
    else {
      setLoading(false);
      setError("No room id");
    }

    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading…</div>;
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-lg">{error}</p>
        <button onClick={() => navigate("/rooms")} className="mt-4 px-4 py-2 rounded bg-slate-900 text-white">
          Back to rooms
        </button>
      </div>
    );
  }
  if (!room) return null; // defensive fallback

  // Safe usage from here on: room is defined
  const mainImage = room.images && room.images.length > 0 ? room.images[0] : (room.image ?? assets.regImage);

  return (
    <div className="py-8">
      <h1>{room?.name ?? "Room"}</h1>
      <img src={mainImage} alt={room?.name ?? "room"} className="w-full h-64 object-cover" />
      {/* rest of your markup using room safely, e.g. room?.hotel?.address */}
    </div>
  );
}

export default RoomDetails;
