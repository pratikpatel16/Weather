(function () {
    'use strict';

    const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

    const elements = {
        form: document.getElementById('weather-form'),
        apiKey: document.getElementById('api-key'),
        city: document.getElementById('city'),
        country: document.getElementById('country'),
        submitBtn: document.getElementById('get-weather-btn'),
        errorMessage: document.getElementById('error-message'),
        weatherSection: document.getElementById('weather-section'),
        locationName: document.getElementById('location-name'),
        currentDate: document.getElementById('current-date'),
        temperature: document.getElementById('temperature'),
        weatherIcon: document.getElementById('weather-icon'),
        weatherCondition: document.getElementById('weather-condition'),
        feelsLike: document.getElementById('feels-like'),
        humidity: document.getElementById('humidity'),
        windSpeed: document.getElementById('wind-speed'),
        pressure: document.getElementById('pressure'),
        visibility: document.getElementById('visibility'),
        sunrise: document.getElementById('sunrise'),
        sunset: document.getElementById('sunset'),
    };

    let apiKeyCache = null;

    function init() {
        loadCachedApiKey();
        bindEvents();
    }

    function loadCachedApiKey() {
        try {
            const cached = localStorage.getItem('weatherly_api_key');
            if (cached) {
                elements.apiKey.value = cached;
                apiKeyCache = cached;
            }
        } catch (e) {
            console.warn('Unable to access localStorage:', e);
        }
    }

    function saveApiKey(key) {
        try {
            localStorage.setItem('weatherly_api_key', key);
            apiKeyCache = key;
        } catch (e) {
            console.warn('Unable to save to localStorage:', e);
        }
    }

    function bindEvents() {
        elements.form.addEventListener('submit', handleSubmit);
        elements.apiKey.addEventListener('input', () => {
            elements.errorMessage.textContent = '';
        });
        elements.city.addEventListener('input', () => {
            elements.errorMessage.textContent = '';
        });
        elements.country.addEventListener('input', () => {
            elements.errorMessage.textContent = '';
        });
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const apiKey = elements.apiKey.value.trim();
        const city = elements.city.value.trim();
        const country = elements.country.value.trim().toUpperCase();

        if (!apiKey) {
            showError('Please enter your OpenWeatherMap API key.');
            elements.apiKey.focus();
            return;
        }

        if (!city) {
            showError('Please enter a city name.');
            elements.city.focus();
            return;
        }

        if (!country) {
            showError('Please enter a country code (e.g., US, UK, DE).');
            elements.country.focus();
            return;
        }

        if (country.length !== 2) {
            showError('Country code must be 2 letters (ISO 3166).');
            elements.country.focus();
            return;
        }

        saveApiKey(apiKey);
        setLoading(true);
        hideError();
        hideWeather();

        try {
            const data = await fetchWeather(apiKey, city, country);
            displayWeather(data);
        } catch (error) {
            showError(error.message);
        } finally {
            setLoading(false);
        }
    }

    async function fetchWeather(apiKey, city, country) {
        const query = `${city},${country}`;
        const url = `${API_BASE_URL}?q=${encodeURIComponent(query)}&appid=${encodeURIComponent(apiKey)}&units=metric`;

        let response;
        try {
            response = await fetch(url);
        } catch (networkError) {
            throw new Error('Network error. Please check your internet connection and try again.');
        }

        if (!response.ok) {
            let errorMessage = 'Failed to fetch weather data.';

            if (response.status === 401) {
                errorMessage = 'Invalid API key. Please check your OpenWeatherMap API key and try again.';
            } else if (response.status === 404) {
                errorMessage = `Location "${city}, ${country}" not found. Please check the city and country code.`;
            } else if (response.status === 429) {
                errorMessage = 'Too many requests. Please wait a moment and try again.';
            } else if (response.status >= 500) {
                errorMessage = 'Weather service temporarily unavailable. Please try again later.';
            }

            try {
                const errorData = await response.json();
                if (errorData.message) {
                    errorMessage = errorData.message;
                }
            } catch (e) {
            }

            throw new Error(errorMessage);
        }

        const data = await response.json();

        if (!data.main || !data.weather || !data.weather[0]) {
            throw new Error('Unexpected response format from weather service.');
        }

        return data;
    }

    function displayWeather(data) {
        const {
            name,
            sys: { country, sunrise: sunriseTs, sunset: sunsetTs },
            main: { temp, feels_like, humidity, pressure },
            weather: [{ id, main: condition, description, icon }],
            wind: { speed },
            visibility,
            dt,
            timezone,
        } = data;

        elements.locationName.textContent = `${name}, ${country}`;
        elements.currentDate.textContent = formatDate(dt, timezone);
        elements.temperature.textContent = Math.round(temp);
        elements.weatherCondition.textContent = description;
        elements.feelsLike.textContent = `${Math.round(feels_like)}°C`;
        elements.humidity.textContent = `${humidity}%`;
        elements.windSpeed.textContent = `${speed} m/s`;
        elements.pressure.textContent = `${pressure} hPa`;
        elements.visibility.textContent = visibility ? `${(visibility / 1000).toFixed(1)} km` : 'N/A';
        elements.sunrise.textContent = formatTime(sunriseTs, timezone);
        elements.sunset.textContent = formatTime(sunsetTs, timezone);

        const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
        elements.weatherIcon.src = iconUrl;
        elements.weatherIcon.alt = description;

        showWeather();
    }

    function formatDate(timestamp, timezoneOffset) {
        const date = new Date((timestamp + timezoneOffset) * 1000);
        return date.toLocaleDateString(undefined, {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    }

    function formatTime(timestamp, timezoneOffset) {
        const date = new Date((timestamp + timezoneOffset) * 1000);
        return date.toLocaleTimeString(undefined, {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        });
    }

    function setLoading(isLoading) {
        elements.submitBtn.disabled = isLoading;
        elements.submitBtn.classList.toggle('loading', isLoading);
        elements.apiKey.disabled = isLoading;
        elements.city.disabled = isLoading;
        elements.country.disabled = isLoading;
    }

    function showError(message) {
        elements.errorMessage.textContent = message;
    }

    function hideError() {
        elements.errorMessage.textContent = '';
    }

    function showWeather() {
        elements.weatherSection.hidden = false;
    }

    function hideWeather() {
        elements.weatherSection.hidden = true;
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();