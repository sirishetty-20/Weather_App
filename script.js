// ============================================================
// Weather Information System
// Vanilla JavaScript - uses OpenWeatherMap public REST API
// ============================================================

// TODO: Replace with your OpenWeatherMap API key.
// Get a free key at https://openweathermap.org/api
const API_KEY = "7240a5a836d56dd75b6f5dc41710bd3a";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

// DOM elements
const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");

const loadingEl = document.getElementById("loading");
const statusEl = document.getElementById("status-message");
const statusTitleEl = document.getElementById("status-title");
const statusDetailEl = document.getElementById("status-detail");
const statusIconEl = statusEl.querySelector(".status-icon");
const retryButton = document.getElementById("retry-button");

const weatherCard = document.getElementById("weather-card");
const cityNameEl = document.getElementById("city-name");
const conditionDescEl = document.getElementById("condition-desc");
const iconEl = document.getElementById("weather-icon");
const temperatureEl = document.getElementById("temperature");
const feelsLikeEl = document.getElementById("feels-like");
const humidityEl = document.getElementById("humidity");
const windSpeedEl = document.getElementById("wind-speed");
const pressureEl = document.getElementById("pressure");
const visibilityEl = document.getElementById("visibility");

// Remember the last searched city so "Try again" can retry
let lastSearchedCity = "";

// ---------- Event listeners ----------
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const city = cityInput.value.trim();

  if (city === "") {
    showStatus({
      type: "info",
      icon: "ℹ️",
      title: "Please enter a city",
      detail: "Type a city name (e.g. London) and press Search.",
      showRetry: false,
    });
    return;
  }

  getWeather(city);
});

retryButton.addEventListener("click", function () {
  if (lastSearchedCity) {
    getWeather(lastSearchedCity);
  }
});

// ---------- Fetch weather ----------
async function getWeather(city) {
  lastSearchedCity = city;
  showLoading();

  const url =
    API_URL +
    "?q=" +
    encodeURIComponent(city) +
    "&appid=" +
    API_KEY +
    "&units=metric";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      handleApiError(response.status);
      return;
    }

    const data = await response.json();

    // Guard against unexpected shape / empty response
    if (!data || !data.main || !data.weather || data.weather.length === 0) {
      showStatus({
        type: "error",
        icon: "🔍",
        title: "No results",
        detail: "We couldn't find weather data for that city. Try a different name.",
        showRetry: false,
      });
      return;
    }

    displayWeather(data);
  } catch (error) {
    // Network failure, offline, DNS, CORS, aborted request, etc.
    console.error(error);
    showStatus({
      type: "error",
      icon: "📡",
      title: "Network error",
      detail: "We couldn't reach the weather service. Check your connection and try again.",
      showRetry: true,
    });
  } finally {
    hideLoading();
  }
}

// Map API HTTP status codes to friendly messages
function handleApiError(status) {
  if (status === 404) {
    showStatus({
      type: "error",
      icon: "🔍",
      title: "City not found",
      detail: "We couldn't find that city. Check the spelling and try again.",
      showRetry: false,
    });
  } else if (status === 401) {
    showStatus({
      type: "error",
      icon: "🔑",
      title: "Invalid API key",
      detail: "The OpenWeatherMap API key is missing or invalid. Update it in script.js.",
      showRetry: false,
    });
  } else if (status === 429) {
    showStatus({
      type: "error",
      icon: "⏳",
      title: "Too many requests",
      detail: "You've hit the API rate limit. Please wait a moment and try again.",
      showRetry: true,
    });
  } else if (status >= 500) {
    showStatus({
      type: "error",
      icon: "🛠️",
      title: "Weather service is down",
      detail: "The service is temporarily unavailable. Please try again shortly.",
      showRetry: true,
    });
  } else {
    showStatus({
      type: "error",
      icon: "⚠️",
      title: "Something went wrong",
      detail: "Unexpected error (code " + status + "). Please try again.",
      showRetry: true,
    });
  }
}

// ---------- Display weather ----------
function displayWeather(data) {
  const weather = data.weather[0];

  cityNameEl.textContent = data.name + ", " + data.sys.country;
  conditionDescEl.textContent = weather.main + " - " + weather.description;

  iconEl.src = "https://openweathermap.org/img/wn/" + weather.icon + "@2x.png";
  iconEl.alt = weather.description;

  temperatureEl.textContent = Math.round(data.main.temp);
  feelsLikeEl.textContent = Math.round(data.main.feels_like);

  humidityEl.textContent = data.main.humidity + " %";
  windSpeedEl.textContent = data.wind.speed + " m/s";
  pressureEl.textContent = data.main.pressure + " hPa";

  if (typeof data.visibility === "number") {
    visibilityEl.textContent = (data.visibility / 1000).toFixed(1) + " km";
  } else {
    visibilityEl.textContent = "N/A";
  }

  hideStatus();
  showWeatherCard();
}

// ---------- UI state helpers ----------
function showLoading() {
  loadingEl.classList.remove("hidden");
  hideStatus();
  hideWeatherCard();
  searchButton.disabled = true;
  searchButton.textContent = "Searching...";
}

function hideLoading() {
  loadingEl.classList.add("hidden");
  searchButton.disabled = false;
  searchButton.textContent = "Search";
}

function showStatus({ type, icon, title, detail, showRetry }) {
  statusIconEl.textContent = icon;
  statusTitleEl.textContent = title;
  statusDetailEl.textContent = detail;

  statusEl.classList.remove("hidden", "info");
  if (type === "info") statusEl.classList.add("info");

  if (showRetry) {
    retryButton.classList.remove("hidden");
  } else {
    retryButton.classList.add("hidden");
  }

  hideWeatherCard();
}

function hideStatus() {
  statusEl.classList.add("hidden");
}

function showWeatherCard() {
  weatherCard.classList.remove("hidden");
}

function hideWeatherCard() {
  weatherCard.classList.add("hidden");
}
