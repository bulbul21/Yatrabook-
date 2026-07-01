import React from "react";

const Section = ({ title, items }) => {
    return (
        <div className="mb-10">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">{title}</h2>
                <a href="#" className="text-sm text-red-500 hover:underline">
                    See All &rsaquo;
                </a>
            </div>
            <div className="flex overflow-x-auto space-x-4 py-4 scrollbar-hide">
                {items.map((item, index) => (
                    <div
                        key={index}
                        className="min-w-[160px] md:min-w-[200px] max-w-[200px] flex-shrink-0"
                    >
                        <img
                            src={item.image}
                            alt={item.title}
                            className="rounded-lg shadow-md w-full h-[250px] object-cover"
                        />
                        <div className="mt-2">
                            {item.rating && (
                                <div className="bg-black text-white text-sm px-2 py-1 rounded flex items-center gap-2 w-fit mb-1">
                                    <span>⭐ {item.rating}</span>
                                    <span>{item.votes}</span>
                                </div>
                            )}
                            <h3 className="font-semibold">{item.title}</h3>
                            <p className="text-sm text-gray-600">{item.subtitle}</p>
                            {item.date && <p className="text-sm text-gray-600">{item.date}</p>}
                            {item.venue && <p className="text-sm text-gray-500">{item.venue}</p>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Show = () => {
    const recommendedMovies = [
        {
            title: "Sikandar",
            subtitle: "Action/Drama",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-Ni4xLzEwICAyNC45SyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00394804-ujrgqmlwjv-portrait.jpg",
            rating: "6.1/10",
            votes: "24.9K Votes",
        },
        {
            title: "Chhaava",
            subtitle: "Action/Drama/Historical",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OS4yLzEwICAzMzcuMksgVm90ZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00408691-ccqetrbtcj-portrait.jpg",
            rating: "9.2/10",
            votes: "337.2K Votes",
        },
        {
            title: "The Diplomat",
            subtitle: "Action/Thriller",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC44LzEwICAyMy45SyBWb3Rlcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00363454-yvvwucdegu-portrait.jpg",
            rating: "8.8/10",
            votes: "23.8K Votes",
        },
        {
            title: "A Minecraft Movie",
            subtitle: "Action/Animation/Comedy",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC4zLzEwICAxLjFLIFZvdGVz,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00410687-ctlnataapv-portrait.jpg",
            rating: "8.3/10",
            votes: "1.1K Votes",
        },
        {
            title: "L2: Empuraan",
            subtitle: "Action/Crime/Thriller",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-image,i-discovery-catalog@@icons@@star-icon-202203010609.png,lx-24,ly-615,w-29,l-end:l-text,ie-OC4xLzEwICAxMDQuMksgVm90ZXM%3D,fs-29,co-FFFFFF,ly-612,lx-70,pa-8_0_0_0,l-end/et00305698-jquqhbdnvv-portrait.jpg",
            rating: "8.1/10",
            votes: "104.1K Votes",
        },
    ];

    const musicStudio = [
        {
            title: "Jashn E Sufi with Lakhwinder Wadali",
            date: "Sun, 20 Apr",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U3VuLCAyMCBBcHI%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00439814-vnjxpefqbq-portrait.jpg",
            venue: "Indore",
        },
        {
            title: "Sagar Waali Qawwali - Bharat Tour 2025 (Indore)",
            date: "Sat, 24 May",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U2F0LCAyNCBNYXk%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00433827-jjecfuxpzx-portrait.jpg",
            venue: "Venue To Be Announced: Indore",
        },
        {
            title: "Abhangwari By Mahesh Kale",
            date: "Sun, 29 Jun",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U3VuLCAyOSBKdW4%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00438264-vmcxkjmmxn-portrait.jpg",
            venue: "Labh Mandapam, Indore",
        },
        {
            title: "Guns N' Roses: India 2025",
            date: "Sat, 17 May",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U2F0LCAxNyBNYXk%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00437140-nxqwpvqzzn-portrait.jpg",
            venue: "Mahalaxmi Race Course: Mumbai",
        },
        {
            title: "BADI BAATCHIT - Ft. Lushcurry",
            date: "Sun, 15 Jun",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U3VuLCAxNSBKdW4%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00439589-rswfvzvdjn-portrait.jpg",
            venue: "Gokul Marriage Garden: Indore",
        },
    ];

    const outdoorEvents = [
        {
            title: "RAJASTHAN ROYALS - JAIPUR",
            date: "Sun, 13 Apr onwards",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U3VuLCAxMyBBcHIgb253YXJkcw%3D%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end:l-image,i-discovery-catalog@@icons@@bundle-icon-shadow-4x.png,lx-15,ly-15,w-50,l-end/et00434722-jgawcdwqjn-portrait.jpg",
            venue: "Multiple Venues",
        },
        {
            title: "Sagar Waali Qawwali - Bharat Tour 2025 (Indore)",
            date: "Sat, 24 May",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U3VuLCAyMCBBcHI%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00439814-vnjxpefqbq-portrait.jpg",
            venue: "Venue To Be Announced: Indore",
        },
        {
            title: "Jo Bolta Hai Wohi Hota Hai feat Harsh Gujral",
            date: "Sun, 6 Jul",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U3VuLCA2IEp1bA%3D%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00145294-cwtvqabkvc-portrait.jpg",
            venue: "Ravindra Natya Grah: Indore",
        },
        {
            title: "Mohabbat Zindabad by Jai Singh",
            date: "Sat, 17 May",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-U2F0LCAxNyBNYXk%3D,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00349259-tftsrwbqjl-portrait.jpg",
            venue: "Venue To Be Announced: Indore",
        },
        {
            title: "Moon Clock Workshop",
            date: "Mon, 7 Apr onwards",
            image: "https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC:w-400.0,h-660.0,cm-pad_resize,bg-000000,fo-top:l-text,ie-TW9uLCA3IEFwciBvbndhcmRz,fs-29,co-FFFFFF,ly-612,lx-24,pa-8_0_0_0,l-end/et00411630-utenanened-portrait.jpg",
            venue: "Tiny House Cafe: Indore",
        },
    ];

    return (
        <div className="bg-gray-50 min-h-screen py-6 px-4 md:px-10">
            {/* Search Bar */}
            <div className="flex justify-center mb-8">
                <input
                    type="text"
                    placeholder="Search events, movies, artists..."
                    className="w-full max-w-xl px-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
                <button className="ml-2 px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition">
                    Search
                </button>

            </div>

            {/* Content Sections */}
            <Section title="Recommended Movies" items={recommendedMovies} />
            <Section title="Your Music Studio" items={musicStudio} />
            <Section title="Outdoor Events" items={outdoorEvents} />
        </div>
    );
};

export default Show;
