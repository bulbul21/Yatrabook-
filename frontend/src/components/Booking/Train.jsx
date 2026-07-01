import React, { useState } from "react";
import axios from "axios";

const Train = () => {
  const [date, setDate] = useState("");
  const [trainData, setTrainData] = useState([]);

const options = {
    method: 'GET',
    url: 'https://irctc1.p.rapidapi.com/api/v1/searchTrain',
    params: {query: '190'},
    headers: {
      'x-rapidapi-key': '84b4fb45d5mshc8165a839632059p1a2bf7jsn259b2b094981',
      'x-rapidapi-host': 'irctc1.p.rapidapi.com'
    }
  };
  
  async function fetchData() {
      try {
          const response = await axios.request(options);
          setTrainData(response.data.data);
          console.log(response.data);
      } catch (error) {
          console.error(error);
      }
  }
  
  return (
    <div className="min-h-screen bg-[#fdf8f4] p-6 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-6 text-center">Train Ticket Booking</h1>

      {/* Image */}
      <div className="w-full max-w-3xl">
        <img
          src="https://media.istockphoto.com/id/1485287542/photo/vande-bharat-express-heading-towards-thiruvandapuram-kerala-india.jpg?s=2048x2048&w=is&k=20&c=wjcWq_CiK2rGiMlPukYWucvZ6C81E-WOJhl-e9dL5BM="
          alt="Train"
          className="w-full h-64 object-cover rounded-lg shadow-lg"
        />
      </div>

      {/* Form */}
      <div className="bg-white w-full max-w-4xl mt-6 p-6 rounded-lg shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col">
            <label className="font-semibold text-gray-700">From</label>
            <input
              type="text"
              placeholder="Enter origin"
              className="border p-3 rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-gray-700">To</label>
            <input
              type="text"
              placeholder="Enter destination"
              className="border p-3 rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-gray-700">Date of Journey</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border p-3 rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={fetchData}
            className="bg-blue-600 text-white px-6 py-3 rounded-md text-lg font-semibold hover:bg-blue-700 transition"
          >
            Search
          </button>
        </div>
      </div>

      {/* Train Data Table */}
      {trainData.length > 0 && (
        <div className="mt-8 w-full max-w-6xl overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Train No</th>
                <th className="py-3 px-4 text-left">Train Name</th>
                <th className="py-3 px-4 text-left">New Train No</th>
              </tr>
            </thead>
            <tbody>
              {trainData.map((train, index) => (
                <tr key={index} className="border-b hover:bg-gray-50 transition duration-150">
                  <td className="py-3 px-4">{train.train_number}</td>
                  <td className="py-3 px-4">{train.train_name}</td>
                  <td className="py-3 px-4">{train.new_train_number}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Train;
