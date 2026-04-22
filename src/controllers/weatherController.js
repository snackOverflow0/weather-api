import axios from "axios";
import { saveCity } from "../models/weatherModel.js";

export const getWeather = async (req, res) => {
  try {
    const { city } = req.body;

    if (!city) {
      return res.status(400).json({
        error: "City is required"
      });
    }

    const apiKey = process.env.WEATHER_API_KEY;

    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = response.data;

    await saveCity(
      data.name,
      data.main.temp,
      data.weather[0].description
    );

    res.status(200).json(data);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};