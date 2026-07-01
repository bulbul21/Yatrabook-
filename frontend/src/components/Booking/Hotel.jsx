import React from "react";
const Hotel = () => {
    const hotels = [
        {
            id: 1,
            name: "Super Townhouse Jayanagar",
            location: "Near Sagar Hospital, Tilak Nagar, Bangalore • 0.6 km",
            rating: "4.6 (1295 Ratings)",
            amenities: ["Free Wifi", "Iron", "Daily housekeeping", "+ 3 more"],
            price: "₹1144",
            originalPrice: "₹5009",
            discount: "71% off",
            taxes: "+ ₹259 taxes & fees per room per night",
            image: "https://images.oyoroomscdn.com/uploads/hotel_image/85/medium/5da0b6a5ae2e3ddb.jpg"
        },
        {
            id: 2,
            name: "Hotel O Varcity Phi Premium Pavilion ,Above HDFC Bank",
            location: "B T M Layout, Bangalore • 2.8 km",
            rating: "4.5 (1136 Ratings)",
            amenities: ["Living Room", "Toiletries available", "Washing Machine", "+ 46 more"],
            price: "₹752",
            originalPrice: "₹3485",
            discount: "73% off",
            taxes: "+ ₹175 taxes & fees per room per night",
            image: "https://images.oyoroomscdn.com/uploads/hotel_image/9287/medium/xbwupyvasrjo.jpg"
        },
        {
            id: 3,
            name: "Hotel Comfort Stay",
            location: "JP Nagar, Bangalore • 1.2 km",
            rating: "4.3 (890 Ratings)",
            amenities: ["Free Wifi", "AC", "Breakfast included", "+ 2 more"],
            price: "₹999",
            originalPrice: "₹2999",
            discount: "67% off",
            taxes: "+ ₹199 taxes & fees per room per night",
            image: "https://images.oyoroomscdn.com/uploads/hotel_image/37869/medium/a48155255df7c251.jpg"
        },
        {
            id: 4,
            name: "Luxury Inn Residency",
            location: "Koramangala, Bangalore • 3.1 km",
            rating: "4.7 (1560 Ratings)",
            amenities: ["Gym", "Swimming Pool", "Room Service", "+ 5 more"],
            price: "₹1899",
            originalPrice: "₹4599",
            discount: "59% off",
            taxes: "+ ₹299 taxes & fees per room per night",
            image: "https://images.oyoroomscdn.com/uploads/hotel_image/249754/large/qoabothnnqxw.jpg"
        },
        {
            id: 5,
            name: "Budget Stay Plus",
            location: "HSR Layout, Bangalore • 2.0 km",
            rating: "4.2 (1020 Ratings)",
            amenities: ["Parking", "Pet Friendly", "Daily housekeeping", "+ 4 more"],
            price: "₹849",
            originalPrice: "₹2799",
            discount: "70% off",
            taxes: "+ ₹150 taxes & fees per room per night",
            image: "https://images.oyoroomscdn.com/uploads/hotel_image/7468/medium/sskjvurxwoyl.jpg"
        }
    ];

    return (
        <div className="p-4 max-w-7xl mx-auto">
            {/* Search Bar */}
            <div className="flex justify-center mb-8">
                <div className="flex flex-wrap items-center border rounded-lg overflow-hidden shadow-md w-full max-w-3xl">
                    <input
                        type="text"
                        placeholder="Enter you location"
                        className="p-4 w-full sm:w-1/4 border-r outline-none"
                    />
                    <button className="p-4 bg-gray-100 border-r flex items-center justify-center w-full sm:w-auto">
                        <span className="mr-2">📍</span> Near me
                    </button>
                    <div className="p-4 border-r w-full sm:w-auto">
                        Sun, 6 Apr – Mon, 7 Apr
                    </div>
                    <div className="p-4 border-r w-full sm:w-auto">1 Room, 1 Guest</div>
                    <button className="bg-green-500 text-white font-bold p-4 w-full sm:w-auto">
                        Search
                    </button>
                </div>
            </div>

            {/* Hotel Listings */}
            <div className="space-y-8">
                {hotels.map((hotel) => (
                    <div
                        key={hotel.id}
                        className="flex flex-col md:flex-row border rounded-lg shadow-sm overflow-hidden"
                    >
                        <img
                            src={hotel.image}
                            alt={hotel.name}
                            className="w-full md:w-1/3 h-auto object-cover"
                        />
                        <div className="p-4 flex-1">
                            <h2 className="text-xl font-bold">{hotel.name}</h2>
                            <p className="text-gray-600">{hotel.location}</p>
                            <div className="flex flex-wrap gap-2 mt-2 text-sm text-gray-700">
                                <span>⭐ {hotel.rating}</span>
                                {hotel.amenities.map((a, i) => (
                                    <span key={i}>• {a}</span>
                                ))}
                            </div>
                            <div className="mt-4 flex items-center space-x-4">
                                <span className="text-lg font-semibold">{hotel.price}</span>
                                <span className="line-through text-gray-400">{hotel.originalPrice}</span>
                                <span className="text-green-500 font-medium">{hotel.discount}</span>
                            </div>
                            <p className="text-sm text-gray-500">{hotel.taxes}</p>
                            <div className="mt-4 flex gap-2">
                                <button className="border px-4 py-2 rounded hover:bg-gray-100">
                                    View Details
                                </button>
                                <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                                    Book Now
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Hotel;
