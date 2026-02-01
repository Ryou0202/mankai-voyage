// weather.js - Shared weather system for Japan Trip App
// Uses Open-Meteo API (Free, No Key Required)

const WeatherApp = {
  // City coordinates for Japan trip
  cities: {
    tokyo: { lat: 35.6762, lon: 139.6503, name: 'Tokyo' },
    kyoto: { lat: 35.0116, lon: 135.7681, name: 'Kyoto' },
    osaka: { lat: 34.6937, lon: 135.5023, name: 'Osaka' },
    hakone: { lat: 35.2326, lon: 139.1070, name: 'Hakone' }
  },

  // Weather code to icon/description mapping
  weatherCodes: {
    0: { icon: '☀️', desc: 'Clear sky' },
    1: { icon: '🌤️', desc: 'Mainly clear' },
    2: { icon: '⛅', desc: 'Partly cloudy' },
    3: { icon: '☁️', desc: 'Overcast' },
    45: { icon: '🌫️', desc: 'Foggy' },
    48: { icon: '🌫️', desc: 'Foggy' },
    51: { icon: '🌧️', desc: 'Light drizzle' },
    53: { icon: '🌧️', desc: 'Drizzle' },
    55: { icon: '🌧️', desc: 'Heavy drizzle' },
    61: { icon: '🌧️', desc: 'Light rain' },
    63: { icon: '🌧️', desc: 'Rain' },
    65: { icon: '🌧️', desc: 'Heavy rain' },
    71: { icon: '🌨️', desc: 'Light snow' },
    73: { icon: '🌨️', desc: 'Snow' },
    75: { icon: '❄️', desc: 'Heavy snow' },
    80: { icon: '🌦️', desc: 'Rain showers' },
    81: { icon: '🌦️', desc: 'Rain showers' },
    82: { icon: '⛈️', desc: 'Heavy showers' },
    95: { icon: '⛈️', desc: 'Thunderstorm' }
  },

  // Get weather info from code
  getWeatherInfo(code) {
    return this.weatherCodes[code] || { icon: '🌸', desc: 'Pleasant' };
  },

  // Wind speed to petal velocity label
  getVelocityLabel(windSpeed) {
    if (windSpeed < 5) return 'Still air';
    if (windSpeed < 10) return 'Gentle breeze';
    if (windSpeed < 20) return 'Light wind';
    if (windSpeed < 30) return 'Moderate wind';
    if (windSpeed < 40) return 'Strong wind';
    return 'Very windy';
  },

  // Convert wind speed to gauge rotation (-90 to 90 degrees)
  windToRotation(windSpeed) {
    const normalized = Math.min(windSpeed / 50, 1);
    return (normalized * 180) - 90;
  },

  // Save weather to localStorage
  saveWeather(cityKey, data) {
    const weatherData = {
      city: cityKey,
      temp: data.temp,
      windSpeed: data.windSpeed,
      weatherCode: data.weatherCode,
      icon: data.icon,
      desc: data.desc,
      velocityLabel: data.velocityLabel,
      timestamp: Date.now()
    };
    localStorage.setItem('japanTripWeather', JSON.stringify(weatherData));
    return weatherData;
  },

  // Get weather from localStorage
  getStoredWeather() {
    const stored = localStorage.getItem('japanTripWeather');
    if (stored) {
      const data = JSON.parse(stored);
      // Cache for 10 minutes
      if (Date.now() - data.timestamp < 10 * 60 * 1000) {
        return data;
      }
    }
    return null;
  },

  // Fetch weather from API
  async fetchWeather(cityKey = 'tokyo') {
    const city = this.cities[cityKey] || this.cities.tokyo;

    // Check cache first
    const cached = this.getStoredWeather();
    if (cached && cached.city === cityKey) {
      return cached;
    }

    try {
      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`
      );
      const data = await response.json();

      if (data.current_weather) {
        const temp = Math.round(data.current_weather.temperature);
        const windSpeed = data.current_weather.windspeed;
        const weatherCode = data.current_weather.weathercode;
        const weather = this.getWeatherInfo(weatherCode);

        const weatherData = {
          temp,
          windSpeed,
          weatherCode,
          icon: weather.icon,
          desc: weather.desc,
          velocityLabel: this.getVelocityLabel(windSpeed)
        };

        return this.saveWeather(cityKey, weatherData);
      }
    } catch (error) {
      console.log('Weather fetch failed, using default');
    }

    // Return default
    return {
      temp: 15,
      windSpeed: 8,
      icon: '🌸',
      desc: 'Pleasant',
      velocityLabel: 'Gentle breeze'
    };
  },

  // Update weather banner (used on day.html, city.html, etc.)
  async updateWeatherBanner(cityKey = 'tokyo') {
    const weather = await this.fetchWeather(cityKey);

    const bannerIcon = document.getElementById('weather-banner-icon');
    const bannerText = document.getElementById('weather-banner-text');

    if (bannerIcon) bannerIcon.textContent = weather.icon;
    if (bannerText) bannerText.textContent = `${weather.temp}°C, ${weather.desc}`;

    return weather;
  },

  // Update petal gauge widget (used on index.html)
  async updatePetalWidget(cityKey = 'tokyo') {
    const weather = await this.fetchWeather(cityKey);

    const tempEl = document.getElementById('weather-temp');
    const statusEl = document.getElementById('weather-status');
    const gaugeProgress = document.getElementById('gauge-progress');
    const gaugePetal = document.getElementById('gauge-petal');

    if (tempEl) tempEl.textContent = `${weather.temp}°C`;
    if (statusEl) statusEl.textContent = weather.velocityLabel;

    // Animate gauge
    const rotation = this.windToRotation(weather.windSpeed);
    setTimeout(() => {
      if (gaugeProgress) gaugeProgress.style.transform = `rotate(${rotation}deg)`;
      if (gaugePetal) gaugePetal.style.transform = `rotate(${rotation}deg)`;
    }, 300);

    return weather;
  },

  // Detect city from page title or day
  detectCity() {
    const title = document.title.toLowerCase();
    if (title.includes('kyoto')) return 'kyoto';
    if (title.includes('osaka')) return 'osaka';
    if (title.includes('hakone')) return 'hakone';
    return 'tokyo';
  }
};

// ==============================================
// RELATIVE TIME UTILITIES
// ==============================================
const TimeUtils = {
  // Get relative time message for upcoming events
  getRelativeTimeMessage(targetTime) {
    const diffInMinutes = Math.floor((new Date(targetTime) - new Date()) / 60000);

    if (diffInMinutes <= 0) return "Happening now";
    if (diffInMinutes < 60) return `In ${diffInMinutes} mins`;

    return ""; // Hide if it's too far away to keep UI clean
  },

  // Update all time-hanko elements with relative times
  updateRelativeTimes() {
    document.querySelectorAll('.time-hanko[data-time]').forEach(el => {
      const targetTime = el.getAttribute('data-time');
      const relativeEl = el.querySelector('.relative-time');
      if (relativeEl && targetTime) {
        const message = this.getRelativeTimeMessage(targetTime);
        relativeEl.textContent = message;
        relativeEl.style.display = message ? 'block' : 'none';
      }
    });
  }
};

// Auto-initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  const city = WeatherApp.detectCity();

  // Update petal widget if exists (index.html)
  if (document.getElementById('weather-temp')) {
    WeatherApp.updatePetalWidget(city);
  }

  // Update weather banner if exists (day.html, etc.)
  if (document.getElementById('weather-banner-text')) {
    WeatherApp.updateWeatherBanner(city);
  }

  // Update relative times
  TimeUtils.updateRelativeTimes();

  // Refresh relative times every minute
  setInterval(() => TimeUtils.updateRelativeTimes(), 60000);
});
