const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("search-btn");
const weatherResult = document.getElementById("weatherResult");
const errorMessage = document.getElementById("errorMessage");
const locationElement = document.getElementById("location");
const temperatureElement = document.getElementById("temperature");
const feelsLikeElement = document.getElementById("feels-like");
const humidityElement = document.getElementById("humidity");
const windElement = document.getElementById("wind");
const pressureElement = document.getElementById("pressure");
const weatherIconElement = document.getElementById("weather-icon");

const weatherApp = async (cityInput) => {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityInput}&appid=f86efbe6797f21b41bce38c7e664108a&units=metric`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.log("Error:", error);
    return null;
  }
};

const getWeatherIcon = (weatherCode) => {
  const iconMap = {
    "01d": "fas fa-sun",
    "01n": "fas fa-moon",
    "02d": "fas fa-cloud-sun",
    "02n": "fas fa-cloud-moon",
    "03d": "fas fa-cloud",
    "03n": "fas fa-cloud",
    "04d": "fas fa-cloud",
    "04n": "fas fa-cloud",
    "09d": "fas fa-cloud-rain",
    "09n": "fas fa-cloud-rain",
    "10d": "fas fa-cloud-sun-rain",
    "10n": "fas fa-cloud-moon-rain",
    "11d": "fas fa-bolt",
    "11n": "fas fa-bolt",
    "13d": "fas fa-snowflake",
    "13n": "fas fa-snowflake",
    "50d": "fas fa-smog",
    "50n": "fas fa-smog",
  };

  return iconMap[weatherCode] || "fas fa-question";
};

searchBtn.addEventListener("click", async () => {
  const city = cityInput.value.trim();

  if (!city) {
    errorMessage.textContent = "Please enter a city name";
    errorMessage.style.display = "block";
    weatherResult.style.display = "none";
    return;
  }

  try {
    const weatherData = await weatherApp(city);

    if (!weatherData) {
      throw new Error("City not found");
    }

    errorMessage.style.display = "none";
    weatherResult.style.display = "block";

    const { main, name, sys, weather, wind } = weatherData;

    locationElement.textContent = `${name}, ${sys.country}`;
    temperatureElement.textContent = `${Math.round(main.temp)}°C`;
    feelsLikeElement.textContent = `${Math.round(main.feels_like)}°C`;
    humidityElement.textContent = `${main.humidity}%`;
    windElement.textContent = `${Math.round(wind.speed * 3.6)} km/h`;
    pressureElement.textContent = `${main.pressure} hPa`;

    const weatherIconCode = weather[0].icon;
    weatherIconElement.innerHTML = `<i class="${getWeatherIcon(
      weatherIconCode
    )}" style="font-size: 3rem; color: #00796b;"></i>`;
  } catch (error) {
    console.error("Error:", error);
    errorMessage.textContent = error.message || "Failed to fetch weather data";
    errorMessage.style.display = "block";
    weatherResult.style.display = "none";
  }
});

cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});
