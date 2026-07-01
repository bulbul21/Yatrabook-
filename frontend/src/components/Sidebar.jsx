import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuItems = [
    { name: "Train Booking", path: "/train" },
    { name: "Bus Booking", path: "/bus" },
    { name: "Flight Booking", path: "/flight" },
    { name: "Car Booking", path: "/car" },
    { name: "Movie Booking", path: "/movie" },
    { name: "Hotel Booking", path: "/hotel" },
  ];

  return (
    <div className="relative">
      {/* Mobile Toggle Button */}
      <button
        className="md:hidden p-3 bg-blue-600 text-white fixed top-4 left-4 rounded"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-16 left-0 h-full w-64 bg-blue-800 text-white transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 ease-in-out p-5 shadow-lg`}
      >
        <h2 className="text-xl font-bold mb-5">Menu</h2>
        <ul className="space-y-4">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                className="block px-4 py-2 hover:bg-blue-600 rounded"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;