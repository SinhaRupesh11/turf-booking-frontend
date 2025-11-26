📘 Turf Booking Frontend — README
🚀 Overview

This is a frontend-only Turf Booking application built using React, TypeScript, Vite, and Tailwind CSS.
It showcases a clean UI for turf selection, date & timeslot booking, player count, map preview, and location details.

This project is structured for frontend submission, using static map images from OpenStreetMap for easy portability.

🛠️ Tech Stack

React 18 + TypeScript

Vite

Tailwind CSS

React Icons

OpenStreetMap Static Map API (no backend, no API key required)

⚙️ Setup Instructions
1. Clone the repository
git clone https://github.com/your-username/turf-booking-frontend.git
cd turf-booking-frontend

2. Install dependencies
npm install

3. Start development server
npm run dev


Your app will run at:

http://localhost:5173/

4. Build for production
npm run build

📌 Assumptions

This project is frontend only; no backend or database connectivity is included.

Turf, pricing, timeslots, and location data come from static JSON-like files inside /data/.

Map rendering uses static map images (OpenStreetMap) instead of interactive Google Maps.

Booking flow is UI-based only; no real booking/storage is performed.

⏱️ Time Spent

Here’s a rough breakdown of the time spent:

Task	Duration
UI Design & Layout Structure	2+ hours
Components Development (Selectors, Banners, Player Counter, etc.)	3–4 hours
Map Preview + Static Map Integration	1 hour
State Management (Context + Hooks)	1 hour
Testing, Cleanup & Polish	30–45 min

Total Estimated Time: ~7 hours

🐞 Known Issues

Static map images do not support zoom, drag, or interactivity.

No real backend → booking actions do not persist.

Some smaller devices may require UI fine-tuning for best responsiveness.

No error handling for missing or malformed turf data.

Direction button currently triggers only a callback; real map navigation not implemented.

🚧 Pending Improvements

Here are features planned or recommended for future iterations:

✨ UI / UX

Add skeleton loaders for images and content

Add animations for component transitions

Improve mobile responsiveness for smaller screens

📦 Functionality

Connect to real backend (Node/Supabase/MongoDB)

Store bookings, users, and turf availability

Add authentication (login/signup)

📱 Advanced Features

Add favorite turfs

Real-time timeslot availability

OTP-based user verification

📄 Project Structure (Short Overview)
src/
│── components/      # UI components (selectors, banners, counters, map)
│── context/         # Global state (BookingContext)
│── data/            # Static turf & booking data
│── lib/hooks/       # Custom hooks for state logic
│── screens/         # Main pages (BookingPage, TurfDetails)
│── App.tsx          # App root
│── main.tsx         # Entry point