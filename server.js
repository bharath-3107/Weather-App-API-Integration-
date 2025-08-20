const express = require("express");
const fetch = require("node-fetch");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const API_KEY = process.env.OPENWEATHER_API_KEY;

// Weather API route
app.get("/weather", async (req, res) => {
  const city = req.query.city;
  if (!city) {
    return res.status(400).json({ error: "City is required" });
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if (response.ok) {
      res.json({
        city: data.name,
        temperature: data.main.temp,
        description: data.weather[0].description,
      });
    } else {
      res.status(data.cod || 500).json({ error: data.message });
    }
  } catch (error) {
    res.status(500).json({ error: "Unable to fetch weather data" });
  }
});

// Root route
app.get("/", (req, res) => {
  res.send("Weather API is running. Use /weather?city=CityName");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
