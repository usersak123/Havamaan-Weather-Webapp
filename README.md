
# 🌤️ Havamaan — Modern Weather Web App

> A beautifully designed, responsive weather application that brings real-time weather data to your fingertips — powered by [WeatherStack API](https://weatherstack.com/) and built with **Next.js**, **Tailwind CSS**, and **Framer Motion**.

---

## 🌎 Overview

**Havamaan** (meaning *weather* in Marathi/Hindi) is a modern, minimalistic weather web app that allows users to:

- 🌆 Search for any city around the world  
- 🌡️ View live temperature, humidity, wind speed, and conditions  
- 🎨 Experience weather-based dynamic backgrounds and animations  
- 📱 Enjoy a smooth, responsive UI across all devices  
- 🔒 Securely fetch data using a backend API proxy (no key exposure)  

Deployed live on **Vercel** → [havamaan-weather-webapp.vercel.app](https://havamaan-weather-webapp.vercel.app)

---

## 🧠 Tech Stack

| Layer | Technology | Description |
| :-------------------- | :-------------------- | :------------------------------------------------------------- |
| 🌐 **Frontend Framework** | [Next.js](https://nextjs.org/) | React-based SSR framework for fast, scalable web apps |
| 🎨 **Styling** | [Tailwind CSS](https://tailwindcss.com/) | Utility-first CSS framework for modern UI design |
| 💫 **Animations** | [Framer Motion](https://www.framer.com/motion/) | Smooth, fluid animations and transitions |
| ☁️ **Weather Data** | [WeatherStack API](https://weatherstack.com/) | Provides real-time weather details |
| 🔑 **Env Handling** | `.env.local` | Secure storage of private API keys |
| 🧩 **Hosting** | [Vercel](https://vercel.com/) | Zero-config deployment platform for Next.js apps |


---

## ⚙️ Features

✅ Real-time weather information  
✅ Search by city name  
✅ Weather-based background color & icons  
✅ Smooth UI animations and transitions  
✅ Responsive for mobile, tablet, and desktop  
✅ Secure API key proxy (server-side fetching)  
✅ Error handling for invalid or missing cities  

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/usersak123/Havamaan-Weather-Webapp.git
cd Havamaan-Weather-Webapp
````

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Add Environment Variable

Create a `.env.local` file in the root directory and add your WeatherStack API key:

```bash
WEATHERSTACK_KEY=your_access_key_here
```

> 🧩 Get a free API key from [WeatherStack](https://weatherstack.com/)

### 4️⃣ Run Development Server

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧭 How It Works

1. The user enters a city name.
2. The frontend sends a request to `/api/weather?city=<city>`.
3. The backend proxy (Next.js API Route) securely calls the **WeatherStack API** using the hidden key.
4. The JSON weather data is returned to the frontend.
5. UI updates dynamically — temperature, conditions, icons, and backgrounds all change in real time.

---

## 🌈 UI & Animation Highlights

* **Dynamic backgrounds** change with weather conditions.
* **Framer Motion** animations enhance user experience.
* **Glassmorphism** card design for a futuristic feel.
* **Hydration-safe clock** and weather icons.

---

### ⭐ If you like this project, give it a star on [GitHub!](https://github.com/usersak123/Havamaan-Weather-Webapp)

```
