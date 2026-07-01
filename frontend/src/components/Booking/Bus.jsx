import React,{ useState } from "react";

const Bus = () => {
  const [date, setDate] = useState("");

  return (
    <div className="min-h-screen bg-[#fdf8f4] flex flex-col items-center justify-center p-6">
      {/* Title */}
      <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">Bus Ticket Booking</h1>

      {/* Bus Image */}
      <div className="w-full max-w-3xl">
        <img
          src="https://gst-contracts.s3.ap-southeast-1.amazonaws.com/uploads/bcc/cms/asset/avatar/324800/banner6.jpg" // Replace with actual image URL
          alt="Bus"
          className="w-full h-64 object-cover rounded-lg shadow-lg"
        />
      </div>

      {/* Booking Form */}
      <div className="bg-white w-full max-w-4xl mt-6 p-6 rounded-lg shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* From */}
          <div className="flex flex-col">
            <label className="font-semibold text-gray-700">From</label>
            <input
              type="text"
              placeholder="Enter origin"
              className="border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* To */}
          <div className="flex flex-col">
            <label className="font-semibold text-gray-700">To</label>
            <input
              type="text"
              placeholder="Enter destination"
              className="border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Date */}
          <div className="flex flex-col">
            <label className="font-semibold text-gray-700">Date of Journey</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Search Button */}
        <div className="mt-6 text-center">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-md text-lg font-semibold hover:bg-blue-700 transition">
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default Bus;
