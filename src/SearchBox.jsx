import { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";

export default function SearchBox({ updateInfo }) {
  const [city, setCity] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false); // loading state

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "f5a02d63fd5a773f719c4a849e0be6bc";

  const getWeatherInfo = async () => {
    try {
      setLoading(true);
      let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let jsonResponse = await response.json();

      if (jsonResponse.cod !== 200) {
        console.error("City not found:", jsonResponse.message);
        setError(" City not found. Please try another city.");
        setLoading(false);
        return null; //  Return null so previous data stays
      }

      let result = {
        city: city,
        temp: jsonResponse.main.temp,
        tempmin: jsonResponse.main.temp_min,
        tempmax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };

      setError("");
      setLoading(false);
      return result;
    } catch (error) {
      console.error("Error fetching weather data:", error);
      setError("⚠️ Error fetching data. Try again later.");
      setLoading(false);
      return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    //  Validate city input
    if (city.trim() === "") {
      setError(" City name is required!");
      return;
    }

    let newinfo = await getWeatherInfo();

    //  Only update info if city is valid
    if (newinfo) {
      updateInfo(newinfo);
      setSubmitted(city);
    }
  };

  return (
    <div className="searchBox">
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
        />
        <Button variant="contained" type="submit" sx={{ ml: 2 }}>
          Search
        </Button>
      </form>

      {/*  Show current status */}
      {loading && <p style={{ color: "blue" }}>Fetching weather data...</p>}
      {submitted && !error && <p> Last successful city: {submitted}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
