# 🌦️ Mausam — API-Based Weather App

**Mausam** is a simple and elegant weather web application that allows users to check real-time weather updates for any city using a public weather API.  
It displays current temperature, humidity, wind speed, weather conditions, and more — all in a clean, user-friendly interface.

---

## 🚀 Features

- 🌍 Search weather by **city name**
- ⏱️ Displays **real-time weather data**
- 🌡️ Shows **temperature**, **humidity**, **wind speed**, and **conditions**
- 🖼️ Dynamic **weather icons** that change with conditions
- 📅 Current **date and location** display
- ⚡ Built using **vanilla JavaScript**, **HTML**, and **CSS**
- 🔗 Fetches data via **OpenWeatherMap API (or similar)**

---

## 🧰 Tech Stack

- **HTML5** — Structure  
- **CSS3** — Styling and layout  
- **JavaScript (ES6+)** — Logic and API handling  
- **OpenWeatherMap API** — Weather data source

---

## ⚙️ Setup Instructions

Follow these steps to run Mausam locally 👇

### 1. Clone the repository
git clone https://github.com/your-username/mausam.git
mausam/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── icons/
│   ├── home.png
│   └── result.png
└── README.md

API reference:-
https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}&units=metric

Example:-
https://api.openweathermap.org/data/2.5/weather?q=Delhi&appid=YOUR_API_KEY&units=metric

Response Example:-
{
  "name": "Delhi",
  "main": {
    "temp": 29.5,
    "humidity": 60
  },
  "weather": [
    { "main": "Clouds", "description": "overcast clouds" }
  ],
  "wind": { "speed": 4.2 }
}

“Crafted with ☀️ and ☁️ using JavaScript”
