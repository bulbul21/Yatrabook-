
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { removeAuthToken } from "./utils/auth";

export default function Home() {
  const location = useLocation();
  const name = location.state?.name;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen">
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 bg-blue-900 text-white p-5 w-64 transform ${sidebarOpen ? "translate-x-0" : "-translate-x-64"
            } transition-transform md:relative md:translate-x-0 md:w-64 z-50`}
        >
          <h1 className="text-xl font-bold mb-6">Unified Ticket Booking System</h1>
          <nav>
            <ul className="space-y-4">
              <li className="bg-blue-700 p-2 rounded cursor-pointer" onClick={() => navigate("/home")}>Home</li>
              <li className="hover:bg-blue-700 p-2 rounded cursor-pointer" onClick={() => navigate("/bus")}>Bus Booking</li>
              <li className="hover:bg-blue-700 p-2 rounded cursor-pointer" onClick={() => navigate("/car")}>Car Booking</li>
              <li className="hover:bg-blue-700 p-2 rounded cursor-pointer" onClick={() => navigate("/flight")}>Flight Booking</li>
              <li className="hover:bg-blue-700 p-2 rounded cursor-pointer" onClick={() => navigate("/train")}>Train Booking</li>
              <li className="hover:bg-blue-700 p-2 rounded cursor-pointer" onClick={() => navigate("/show")}>Show Booking</li>
              <li className="hover:bg-blue-700 p-2 rounded cursor-pointer" onClick={() => navigate("/hotel")}>Hotel Booking</li>
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-1 bg-gray-100 flex flex-col overflow-auto">
          {/* Navbar */}
          <header className="bg-blue-900 text-white p-4 flex justify-between items-center relative">
            {/* Mobile Menu Button */}
            <button className="md:hidden text-white text-2xl" onClick={() => setSidebarOpen(!sidebarOpen)}>
              {sidebarOpen ? <FaTimes /> : <FaBars />}
            </button>

            <h2 className="text-xl font-semibold">Dashboard</h2>

            {/* Right section: Username + Logout */}
            <div className="flex items-center gap-4">
              <span className="font-medium">{name}</span>
              <button
                onClick={() => {
                  const confirm = window.confirm("Are you sure you want to logout?");
                  if (confirm) {
                    removeAuthToken();
                    navigate("/");
                  }
                }}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
              >
                Logout
              </button>
            </div>
          </header>

          {/* Dashboard Content */}
          <div className="p-6 flex-1 overflow-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
              {/* Cards */}
              {[
                { title: "Bus", img: "https://3.imimg.com/data3/UD/UD/MY-13307380/images-banner-2-500x500.png", path: "/bus" },
                { title: "Car", img: "https://www.shutterstock.com/image-vector/online-ordering-taxi-car-rent-260nw-1490648672.jpg", path: "/car" },
                { title: "Flight", img: "https://images.unsplash.com/photo-1525396524423-64f7b55f5b33?q=80&w=2030&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", path: "/flight" },
                { title: "Train", img: "https://media.istockphoto.com/id/466506979/photo/indian-passenger-train.jpg?s=2048x2048&w=is&k=20&c=Cq3LPLGRcRkuVOuYD-LS4RniYFXTLK5jp69PmbmCQl8=", path: "/train" },
                { title: "Show", img: "https://plus.unsplash.com/premium_photo-1709594070896-fc3869d4dcd6?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", path: "/show" },
                { title: "Hotel", img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", path: "/hotel" },
              ].map(({ title, img, path }) => (
                <div
                  key={title}
                  className="bg-white shadow-md rounded-lg overflow-hidden transform transition duration-300 hover:scale-105 cursor-pointer"
                  onClick={() => navigate(path)}
                >
                  <img src={img} alt={title} className="w-full h-40 object-cover" />
                  <div className="p-4 text-center text-lg font-semibold">{title}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <footer className="bg-blue-900 text-white text-sm text-center p-4">
            <div className="container mx-auto">
              <p>© {new Date().getFullYear()} Unified Ticket Booking System. All rights reserved.</p>
              <div className="flex justify-center gap-4 mt-2 flex-wrap">
                <a href="#" className="hover:underline">Privacy Policy</a>
                <a href="#" className="hover:underline">Terms of Service</a>
                <a href="#" className="hover:underline">Contact Us</a>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Overlay for sidebar on mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
}
