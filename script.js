const apiKey = "29000085e335394aaf196633dceeac94";

// 🌦️ Get weather by city
async function getWeather() {
  const city = document.getElementById("city").value;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  const response = await fetch(url);
  const data = await response.json();

  showWeather(data);
  getForecast(city);
}

// 📍 Get weather by location
function getLocationWeather() {
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    showWeather(data);
    getForecastByCoords(lat, lon);
  });
}

// 🌤️ Show current weather
function showWeather(data) {
  const icon = data.weather[0].icon;

  document.getElementById("weatherResult").innerHTML = `
    <h2>${data.name}</h2>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
    <p>${data.main.temp}°C</p>
    <p>${data.weather[0].description}</p>
  `;

  changeBackground(data.weather[0].main);
}

// 📅 5-day forecast
async function getForecast(city) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

  const response = await fetch(url);
  const data = await response.json();

  displayForecast(data);
}

// 📅 forecast by location
async function getForecastByCoords(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

  const response = await fetch(url);
  const data = await response.json();

  displayForecast(data);
}

// 📊 Display forecast
function displayForecast(data) {
  const uniqueDays = {};

data.list.forEach(item => {
  const date = item.dt_txt.split(" ")[0];

  if (!uniqueDays[date]) {
    uniqueDays[date] = item;
  }
});

const dailyData = Object.values(uniqueDays);

dailyData.slice(0, 5).forEach(item => {
  forecastDiv.innerHTML += `
    <div>
      <p>${new Date(item.dt_txt).toLocaleDateString()}</p>
      <p>${item.main.temp}°C</p>
    </div>
  `;
});
}

// 🌈 Change background
function changeBackground(weather) {
  if (weather.includes("Cloud")) {
    document.body.style.background = "#54717A";
  } else if (weather.includes("Rain")) {
    document.body.style.background = "#57575D";
  } else if (weather.includes("Clear")) {
    document.body.style.background = "#4CAF50";
  } else {
    document.body.style.background = "#1e3c72";
  }
}