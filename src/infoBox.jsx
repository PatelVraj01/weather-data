import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny'; //  Correct Sunny icon import
import "./info.css";

export default function InfoBox({ city, weather, temp, humidity, tempmax, tempmin, feelsLike }) {
  const HOT_URL =
    "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600";
  const COLD_URL =
    "https://images.unsplash.com/photo-1669576582862-c6e0df97d142?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzd8fGNvbGQlMjB3ZWF0aGVyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600";
  const RAIN_URL =
    "https://images.unsplash.com/photo-1434118489318-42a0e62c6235?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cmFpbiUyMHVybHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600";

  //  Choose background image based on humidity/temp
  const weatherImage = humidity > 80 ? RAIN_URL : temp > 15 ? HOT_URL : COLD_URL;

  //  Choose weather icon
  const WeatherIcon = humidity > 80 ? ThunderstormIcon : temp > 15 ? WbSunnyIcon : AcUnitIcon;

  return (
    <div className="infoBox">
      <h1>Weather Info: {weather}</h1>
      <div className="cardcontainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={weatherImage}
            title="Weather image"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {/*  Use city directly */}
              {city} 
              {/*Render selected icon dynamically */}
              <WeatherIcon />
            </Typography>

            <Typography variant="body2" color="text.secondary" component="span">
              <p>Temperature: {temp}&deg;C</p>
              <p>Humidity: {humidity}%</p>
              <p>Max Temperature: {tempmax}&deg;C</p>
              <p>Min Temperature: {tempmin}&deg;C</p>
              <p>
                The weather can be described as <b>{weather}</b> and Feels Like:{" "}
                {feelsLike}&deg;C
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
