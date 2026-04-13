// ===== WeatherVue App =====
class WeatherApp {
    constructor() {
        this.currentCity = 'Tashkent';
        this.isCelsius = true;
        this.weatherData = null;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateDate();
        this.loadWeather(this.currentCity);
    }

    // ===== Event Listeners =====
    setupEventListeners() {
        // Search
        document.getElementById('search-btn').addEventListener('click', () => this.searchWeather());
        document.getElementById('city-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.searchWeather();
        });

        // Unit toggle
        document.getElementById('unit-toggle').addEventListener('click', () => this.toggleUnit());

        // Location
        document.getElementById('location-btn').addEventListener('click', () => this.getLocation());
    }

    // ===== Search Weather =====
    searchWeather() {
        const city = document.getElementById('city-input').value.trim();
        if (city) {
            this.currentCity = city;
            this.loadWeather(city);
        }
    }

    // ===== Load Weather Data =====
    loadWeather(city) {
        // Simulated weather data (in real app, use API)
        const weatherDatabase = {
            'tashkent': { temp: 24, desc: 'Sunny', icon: 'fa-sun', wind: 12, humidity: 45, visibility: 10, pressure: 1013, uv: 6, clouds: 20, sunrise: '05:42 AM', sunset: '07:18 PM' },
            'london': { temp: 15, desc: 'Cloudy', icon: 'fa-cloud', wind: 18, humidity: 72, visibility: 8, pressure: 1008, uv: 3, clouds: 80, sunrise: '06:15 AM', sunset: '08:05 PM' },
            'new york': { temp: 22, desc: 'Partly Cloudy', icon: 'fa-cloud-sun', wind: 15, humidity: 55, visibility: 9, pressure: 1015, uv: 5, clouds: 45, sunrise: '06:30 AM', sunset: '07:45 PM' },
            'tokyo': { temp: 26, desc: 'Clear Sky', icon: 'fa-sun', wind: 10, humidity: 60, visibility: 10, pressure: 1012, uv: 7, clouds: 10, sunrise: '05:20 AM', sunset: '06:50 PM' },
            'paris': { temp: 18, desc: 'Light Rain', icon: 'fa-cloud-rain', wind: 20, humidity: 78, visibility: 6, pressure: 1005, uv: 2, clouds: 90, sunrise: '06:45 AM', sunset: '09:15 PM' },
            'dubai': { temp: 38, desc: 'Hot & Sunny', icon: 'fa-sun', wind: 8, humidity: 30, visibility: 10, pressure: 1010, uv: 11, clouds: 5, sunrise: '05:35 AM', sunset: '06:55 PM' },
            'moscow': { temp: 12, desc: 'Overcast', icon: 'fa-cloud', wind: 22, humidity: 68, visibility: 7, pressure: 1002, uv: 2, clouds: 100, sunrise: '05:50 AM', sunset: '08:30 PM' },
            'istanbul': { temp: 25, desc: 'Partly Cloudy', icon: 'fa-cloud-sun', wind: 14, humidity: 52, visibility: 9, pressure: 1014, uv: 6, clouds: 40, sunrise: '06:10 AM', sunset: '07:35 PM' }
        };

        const data = weatherDatabase[city.toLowerCase()] || this.getRandomWeather();
        this.updateUI(data, city);
    }

    getRandomWeather() {
        const conditions = [
            { temp: 20, desc: 'Sunny', icon: 'fa-sun', wind: 10, humidity: 50, visibility: 10, pressure: 1013, uv: 5, clouds: 15 },
            { temp: 16, desc: 'Cloudy', icon: 'fa-cloud', wind: 15, humidity: 65, visibility: 8, pressure: 1008, uv: 3, clouds: 75 },
            { temp: 22, desc: 'Partly Cloudy', icon: 'fa-cloud-sun', wind: 12, humidity: 55, visibility: 9, pressure: 1012, uv: 4, clouds: 40 },
            { temp: 14, desc: 'Rainy', icon: 'fa-cloud-rain', wind: 18, humidity: 80, visibility: 6, pressure: 1005, uv: 2, clouds: 95 }
        ];
        return conditions[Math.floor(Math.random() * conditions.length)];
    }

    // ===== Update UI =====
    updateUI(data, city) {
        // Update location
        document.getElementById('city-name').textContent = city.charAt(0).toUpperCase() + city.slice(1);

        // Update temperature
        let temp = data.temp;
        if (!this.isCelsius) {
            temp = Math.round(temp * 9/5 + 32);
        }
        document.getElementById('current-temp').textContent = temp;

        // Update weather icon and description
        document.getElementById('weather-icon').innerHTML = `<i class="fas ${data.icon}"></i>`;
        document.getElementById('weather-desc').textContent = data.desc;

        // Update details
        document.getElementById('wind-speed').textContent = `${data.wind} km/h`;
        document.getElementById('humidity').textContent = `${data.humidity}%`;
        document.getElementById('visibility').textContent = `${data.visibility} km`;
        document.getElementById('pressure').textContent = `${data.pressure} hPa`;
        document.getElementById('uv-index').textContent = data.uv;
        document.getElementById('cloud-cover').textContent = `${data.clouds}%`;

        // Update sun times
        if (data.sunrise) document.getElementById('sunrise').textContent = data.sunrise;
        if (data.sunset) document.getElementById('sunset').textContent = data.sunset;

        // Generate hourly forecast
        this.generateHourlyForecast(data);

        // Generate daily forecast
        this.generateDailyForecast(data);
    }

    // ===== Generate Hourly Forecast =====
    generateHourlyForecast(currentData) {
        const container = document.getElementById('hourly-forecast');
        const hours = [];
        const now = new Date();

        for (let i = 0; i < 24; i++) {
            const hour = new Date(now.getTime() + i * 60 * 60 * 1000);
            const hourNum = hour.getHours();
            const temp = currentData.temp + Math.floor(Math.random() * 6 - 3);
            const icons = ['fa-sun', 'fa-cloud-sun', 'fa-cloud', 'fa-cloud-rain'];
            const icon = icons[Math.floor(Math.random() * icons.length)];

            hours.push({
                time: i === 0 ? 'Now' : `${hourNum.toString().padStart(2, '0')}:00`,
                temp: this.isCelsius ? temp : Math.round(temp * 9/5 + 32),
                icon: icon,
                isNow: i === 0
            });
        }

        container.innerHTML = hours.map(h => `
            <div class="hourly-item ${h.isNow ? 'now' : ''}">
                <div class="hourly-time">${h.time}</div>
                <div class="hourly-icon"><i class="fas ${h.icon}"></i></div>
                <div class="hourly-temp">${h.temp}°</div>
            </div>
        `).join('');
    }

    // ===== Generate Daily Forecast =====
    generateDailyForecast(currentData) {
        const container = document.getElementById('daily-forecast');
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const now = new Date();
        const daily = [];

        for (let i = 0; i < 7; i++) {
            const date = new Date(now.getTime() + i * 24 * 60 * 60 * 1000);
            const dayName = i === 0 ? 'Today' : days[date.getDay()];
            const high = currentData.temp + Math.floor(Math.random() * 4);
            const low = currentData.temp - Math.floor(Math.random() * 6) - 2;
            const icons = ['fa-sun', 'fa-cloud-sun', 'fa-cloud', 'fa-cloud-rain'];
            const icon = icons[Math.floor(Math.random() * icons.length)];
            const rainChance = Math.floor(Math.random() * 40);

            daily.push({
                day: dayName,
                high: this.isCelsius ? high : Math.round(high * 9/5 + 32),
                low: this.isCelsius ? low : Math.round(low * 9/5 + 32),
                icon: icon,
                rain: rainChance
            });
        }

        container.innerHTML = daily.map(d => `
            <div class="daily-item">
                <span class="daily-day">${d.day}</span>
                <i class="fas ${d.icon} daily-icon"></i>
                <div class="daily-temps">
                    <span class="daily-high">${d.high}°</span>
                    <span class="daily-low">${d.low}°</span>
                    ${d.rain > 20 ? `<span class="daily-rain"><i class="fas fa-tint"></i> ${d.rain}%</span>` : ''}
                </div>
            </div>
        `).join('');
    }

    // ===== Toggle Unit =====
    toggleUnit() {
        this.isCelsius = !this.isCelsius;
        document.getElementById('unit-toggle').textContent = this.isCelsius ? '°C' : '°F';
        this.loadWeather(this.currentCity);
    }

    // ===== Get Location =====
    getLocation() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    // Simulate getting city from coordinates
                    this.currentCity = 'Current Location';
                    this.loadWeather('tashkent');
                },
                (error) => {
                    alert('Location access denied. Please search manually.');
                }
            );
        }
    }

    // ===== Update Date =====
    updateDate() {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('current-date').textContent = new Date().toLocaleDateString('en-US', options);
    }
}

// ===== Initialize App =====
const weatherApp = new WeatherApp();

// ===== Console Welcome =====
console.log('%c WeatherVue ', 'background: linear-gradient(135deg, #4facfe, #00f2fe); color: white; font-size: 16px; padding: 8px; border-radius: 4px;');
console.log('%c Check the weather anywhere! ', 'color: #4facfe; font-size: 12px;');
