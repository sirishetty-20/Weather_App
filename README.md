# Weather Information System

A simple, beginner-friendly web app that fetches real-time weather data for any city using the OpenWeatherMap public REST API. Built with plain HTML, CSS, and Vanilla JavaScript — no frameworks, no build step.

## Live location in this project

Served at: `/weather/index.html`

## Features

- City name input with validation (rejects empty input)
- HTTP GET request to the OpenWeatherMap API via `fetch()`
- JSON response parsed into a JS object
- Displays: city, country, temperature, feels-like, condition + description, humidity, wind speed, pressure, visibility, and a weather icon
- Friendly error handling for empty input, invalid city, API failure, network failure, and unexpected responses
- Responsive layout, rounded cards, hover effects, subtle fade-in animation

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6)
- [OpenWeatherMap REST API](https://openweathermap.org/api)

## Setup

1. Get a free API key from [OpenWeatherMap](https://home.openweathermap.org/api_keys).
2. Open `script.js` and replace:

   ```js
   const API_KEY = "YOUR_API_KEY_HERE";
   ```

   with your actual key.

3. Open `index.html` in a browser (or serve via any static server / VS Code Live Server).

## Folder Structure

```
Weather-Information-System/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── weather-icons/
```

## Application Workflow

User → HTML input → JS function → HTTP GET request → OpenWeatherMap API → JSON response → JS object → DOM update → weather displayed on page

## JavaScript Concepts Used

Variables, functions, event listeners, `fetch()` with async/await, JSON parsing, DOM manipulation, and try/catch error handling. Every line is intentionally simple so it's easy to explain in an interview.
