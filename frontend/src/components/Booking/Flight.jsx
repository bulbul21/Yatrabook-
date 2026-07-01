import React, { useState } from "react";

const Flight = () => {
  const [date, setDate] = useState("");

  return (
    <div className="min-h-screen bg-[#fdf8f4] flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">Flight Ticket Booking</h1>

      <div className="w-full max-w-3xl">
        <img
          src="https://media.istockphoto.com/id/96653894/photo/airplane-in-sky.jpg?s=612x612&w=0&k=20&c=aWk9C9WCQ4jFgTQZPeycJVugxzcMrmsSoQf2gbiNn8c=" // Replace with actual flight image URL
          alt="Flight"
          className="w-full h-64 object-cover rounded-lg shadow-lg"
        />
      </div>

      <div className="bg-white w-full max-w-4xl mt-6 p-6 rounded-lg shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col">
            <label className="font-semibold text-gray-700">From</label>
            <input type="text" placeholder="Enter departure" className="border p-3 rounded-md focus:ring-2 focus:ring-blue-500" />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-gray-700">To</label>
            <input type="text" placeholder="Enter destination" className="border p-3 rounded-md focus:ring-2 focus:ring-blue-500" />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-gray-700">Departure Date</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border p-3 rounded-md focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>

        <div className="mt-6 text-center">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-md text-lg font-semibold hover:bg-blue-700 transition">
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default Flight;
