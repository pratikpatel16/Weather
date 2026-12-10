# Weatherly

A simple, modern weather web application built with vanilla HTML, CSS, and JavaScript. Uses the OpenWeatherMap API to fetch live weather data.

## Features

- Search weather by city and country code
- Clean, minimalist, responsive design
- Displays current temperature, weather condition, and detailed weather information
- API key entered through the interface (not hardcoded)
- Error handling for invalid API keys, unknown locations, and network issues
- API key cached in localStorage for convenience
- Accessible markup with proper ARIA attributes
- Respects `prefers-reduced-motion` and `prefers-contrast` media queries

## Screenshots

![Weatherly Screenshot](screenshot.png)

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- An OpenWeatherMap API key (free tier available)

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser

Or serve it with a local development server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (npx)
npx serve

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

### Getting an API Key

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to "My API Keys" or "API keys" section
4. Copy your API key
5. Enter it in the Weatherly application

The free tier provides 60 calls/minute and 1,000,000 calls/month.

## Usage

1. Enter your OpenWeatherMap API key in the first field
2. Enter a city name (e.g., "London", "New York", "Tokyo")
3. Enter a 2-letter country code (ISO 3166-1 alpha-2):
   - US for United States
   - UK for United Kingdom
   - DE for Germany
   - FR for France
   - JP for Japan
   - etc.
4. Click "Get Weather"
5. View the current weather information

## Project Structure

```
weatherly/
├── index.html      # Main HTML structure
├── styles.css      # Styling (modern, minimalist, responsive)
├── app.js          # Application logic & API integration
└── README.md       # This file
```

## API Reference

Weatherly uses the [OpenWeatherMap Current Weather Data API](https://openweathermap.org/current).

Endpoint: `https://api.openweathermap.org/data/2.5/weather`

Parameters:
- `q` - City name and country code (e.g., "London,UK")
- `appid` - Your API key
- `units=metric` - Temperature in Celsius

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Accessibility

- Semantic HTML5 elements
- Proper form labels and associations
- ARIA live regions for error messages
- Focus visible states
- Sufficient color contrast
- Responsive text sizing with `clamp()`
- Respects `prefers-reduced-motion`
- Respects `prefers-contrast: high`

## License

MIT License - feel free to use this project for learning or as a starting point for your own weather application.

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons from [OpenWeatherMap Weather Icons](https://openweathermap.org/weather-conditions)