import React from "react";

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/hotel" className="hover:underline">Hotel Booking</a></li>
            <li><a href="/bus" className="hover:underline">Bus Booking</a></li>
            <li><a href="/car" className="hover:underline">Car Booking</a></li>
            <li><a href="/flight" className="hover:underline">Flight Booking</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/about" className="hover:underline">About Us</a></li>
            <li><a href="/contact" className="hover:underline">Contact</a></li>
            <li><a href="/careers" className="hover:underline">Careers</a></li>
            <li><a href="/terms" className="hover:underline">Terms & Conditions</a></li>
            <li><a href="/privacy" className="hover:underline">Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-4">Help</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/faq" className="hover:underline">FAQ</a></li>
            <li><a href="/support" className="hover:underline">Support</a></li>
            <li><a href="/cancellation" className="hover:underline">Cancellation</a></li>
            <li><a href="/refund" className="hover:underline">Refund Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-semibold mb-4">Follow Us</h4>
          <div className="flex space-x-4 text-xl">
            <a href="#" className="hover:text-gray-300">🌐</a>
            <a href="#" className="hover:text-gray-300">📘</a>
            <a href="#" className="hover:text-gray-300">🐦</a>
            <a href="#" className="hover:text-gray-300">📸</a>
          </div>
        </div>
      </div>

      <div className="bg-blue-950 text-center py-4 text-sm text-gray-300">
        © {new Date().getFullYear()} MyBookingSite. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
