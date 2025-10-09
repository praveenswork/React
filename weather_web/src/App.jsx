import { useEffect, useState } from "react";
import "./App.css";
import searchIcon from "./assets/Search.png";
import cloudyIcon from "./assets/cloudy.png";
import drizzleIcon from "./assets/drizzle.png";
import rainIcon from "./assets/heavy-rain.png";
import snowIcon from "./assets/snow.png";
import humidityIcon from "./assets/humidity.png";
import clearIcon from "./assets/clear.png";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const WeatherDetails = ({
  icon,
  temp,
  location,
  country,
  lat,
  long,
  humidity,
  windSpeed,
}) => {
  return (
    <>
      <div className="icon-image">
        <img src={icon} alt="Image" width={"300px"} />
      </div>
      <div className="temp">{temp}°C</div>
      <div className="location">{location}</div>
      <div className="country">{country}</div>
      <div className="cord">
        <div>
          <span className="lat">Latitude </span>
          <span>{lat}</span>
        </div>
        <div>
          <span className="long">Longitude </span>
          <span>{long}</span>
        </div>
      </div>
      <div className="data">
        <div>
          <span className="humidity">Humidity </span>
          <span>{humidity}%</span>
        </div>

        <div>
          <span className="windspeed">Wind Speed </span>
          <span>{windSpeed} m/s</span>
        </div>
      </div>
    </>
  );
};

function App() {
  const [text, setText] = useState("London");
  const [icon, setIcon] = useState(snowIcon);
  const [temp, setTemp] = useState(0);
  const [location, setLocation] = useState("Location");
  const [country, setCountry] = useState("Country");
  const [lat, setLat] = useState(0);
  const [long, setLong] = useState(0);
  const [cityNotFound, setCityNotFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [humidity, setHumidity] = useState(0);
  const [windSpeed, setWindSpeed] = useState(0);
  const [error, setError] = useState();

  const weatherIconMap = {
    "01d": clearIcon,
    "01n": clearIcon,
    "02d": cloudyIcon,
    "02n": cloudyIcon,
    "03d": drizzleIcon,
    "03n": drizzleIcon,
    "09d": rainIcon,
    "09d": rainIcon,
    "10d": rainIcon,
    "10d": rainIcon,
    "13d": snowIcon,
    "13d": snowIcon,
  };

  const search = async () => {
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=${API_KEY}`;

    try {
      setLoading(true);
      let res = await fetch(url);
      let data = await res.json();

      if (data.cod === "404") {
        setCityNotFound(true);
        setLoading(false);
        return;
      }

      // Converting Kelvin to Celsius
      setTemp(Math.floor(data.main.temp - 273.15));
      setCountry(data.sys.country);
      setLocation(data.name);
      setLat(data.coord.lat);
      setLong(data.coord.lon);
      setHumidity(data.main.humidity);
      setWindSpeed(data.wind.speed);

      const weatherIconCode = data.weather[0].icon;
      setIcon(weatherIconMap[weatherIconCode] || clearIcon);
      setCityNotFound(false);
    } catch (error) {
      console.error("An error occurred:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCity = (e) => {
    setText(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      search();
    }
  };

  useEffect(() => {
    // Run search only once on component mount
    search();
  }, []);

  return (
    <>
      <div className="container">
        <div className="input-container">
          <input
            type="text"
            className="city-input"
            placeholder="Search City"
            onChange={handleCity}
            value={text}
            onKeyDown={handleKeyDown}
          />
          <div className="search-icon" onClick={() => search()}>
            <img src={searchIcon} alt="Search" className="search-icon" />
          </div>
        </div>
        <center className="error-details">
          {loading && <div className="Loading-Message">Loading...</div>}
          {error && <div className="error-message"> error</div>}
          {cityNotFound && (
            <div className="city-not-found"> City Not Found</div>
          )}
        </center>
        <div>
          <WeatherDetails
            icon={icon}
            temp={temp}
            location={location}
            country={country}
            lat={lat}
            long={long}
            humidity={humidity}
            windSpeed={windSpeed}
          />
        </div>
        <center>
          <p className="copyright">
            Designed by <span>Praveen</span>
          </p>
        </center>
      </div>
    </>
  );
}

export default App;
