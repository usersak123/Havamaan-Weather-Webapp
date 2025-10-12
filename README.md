Weather Finder App

📖 Project Description
Weather Finder is a modern, responsive web application built with Next.js and Tailwind CSS that fetches live weather data from the WeatherStack API. It provides an intuitive interface to search for weather in any city, displaying key details like temperature, humidity, wind speed, and more. The app features subtle animations, dynamic colorful backgrounds based on weather conditions, and lightweight particle effects (e.g., raindrops or snowflakes) for an engaging user experience.

This project demonstrates:

Server-side API proxying for secure key handling.
Client-side animations with Framer Motion.
Responsive design for mobile/desktop.
Weather-themed UI enhancements (gradients, emojis, glassmorphism).
It's ideal for beginners learning Next.js, API integration, and modern React patterns. The free tier of WeatherStack (250 calls/month) is sufficient for development and demos.

✨ Features
Live Weather Data: Fetches current temperature, humidity, wind speed, cloud cover, visibility, pressure, precipitation, and "feels like" temperature from WeatherStack.
City Search: Simple input with Enter key support and loading states.
Dynamic UI:
Colorful gradients that change based on weather (e.g., sunny: yellow-orange-red; rainy: blue-purple-indigo).
Glassmorphism cards with weather-themed borders and accents.
Emoji-based weather icons with spin/scale animations.
Animations (Framer Motion):
Title slide-in.
Search bar/button hover/focus effects (scale, glow).
Weather card scale-up and fade-in.
Temperature 3D flip on update.
Staggered reveal for detail grid.
Particles: CSS-based raindrops (blue) or snowflakes (sparkling white) for rainy/snowy conditions.
Live Clock: Subtle top-right clock with golden glow (client-side to avoid hydration issues).
Error Handling: Graceful messages for invalid cities or API errors.
Responsive Design: Mobile-friendly (stacked layout, adaptive fonts/sizes).
Performance: Lightweight—no heavy libraries beyond essentials. Hydration-safe (no SSR mismatches).
Tech Stack:

Frontend: Next.js (Pages Router, JS), Tailwind CSS, Framer Motion.
Backend: Next.js API routes (proxy for WeatherStack).
API: WeatherStack (free tier: current weather, 250 calls/month).
📋 Prerequisites
Node.js: v18+ (download from nodejs.org).
WeatherStack API Key: Free account at weatherstack.com (sign up, copy Access Key from dashboard).
Git: For version control (optional, but recommended for deployment).
🚀 Installation & Setup
Clone or Create the Project:

bash

Run
Copy code
# If starting from scratch (matches your setup)
npx create-next-app@latest weather-app --js --no-typescript --tailwind --eslint --no-app --no-src-dir
cd weather-app
Install Dependencies:

bash

Run
Copy code
npm install framer-motion
Framer Motion: For animations.
(Tailwind is already included via create-next-app.)
Add API Key:

Create .env.local in the project root:

Run
Copy code
WEATHERSTACK_KEY=your_access_key_here

Run Locally:

bash

Run
Copy code
npm run dev
Open http://localhost:3000.
Search a city (e.g., "London")—data loads with animations and colors.
