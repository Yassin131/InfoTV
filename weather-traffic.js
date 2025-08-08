class WeatherTrafficPage {
    constructor() {
        this.weatherData = {
            location: "Frankfurt am Main",
            temperature: 22,
            condition: "partly-cloudy",
            humidity: 65,
            windSpeed: 15,
            forecast: [
                { day: "Heute", temp: 22, condition: "partly-cloudy" },
                { day: "Morgen", temp: 25, condition: "sunny" },
                { day: "Übermorgen", temp: 19, condition: "rainy" }
            ]
        };
        
        this.trafficData = [
            { route: "A3 Richtung Würzburg", status: "normal", delay: 0, description: "Freie Fahrt" },
            { route: "A5 Richtung Darmstadt", status: "warning", delay: 15, description: "Stau nach Unfall, +15 Min" },
            { route: "A66 Richtung Wiesbaden", status: "normal", delay: 0, description: "Fließender Verkehr" },
            { route: "Stadtring Frankfurt", status: "critical", delay: 25, description: "Baustelle, erhebliche Verzögerung" }
        ];
        
        this.init();
    }
    
    init() {
        this.setupClock();
        this.renderWeatherData();
        this.renderTrafficData();
        this.setupDHLLogo();
        this.updateLastUpdate();
    }
    
    setupClock() {
        const updateClock = () => {
            const now = new Date();
            const timeString = now.toLocaleTimeString('de-DE', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
            const dateString = now.toLocaleDateString('de-DE', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            document.getElementById('currentTime').textContent = timeString;
            document.getElementById('currentDate').textContent = dateString;
        };
        
        updateClock();
        setInterval(updateClock, 1000);
    }
    
    renderWeatherData() {
        // Update current temperature
        document.getElementById('currentTemp').textContent = `${this.weatherData.temperature}°C`;
        document.getElementById('humidity').textContent = `${this.weatherData.humidity}%`;
        document.getElementById('windSpeed').textContent = `${this.weatherData.windSpeed} km/h`;
        
        // Update weather icon
        const mainIcon = document.getElementById('mainWeatherIcon');
        this.setWeatherIcon(mainIcon, this.weatherData.condition);
        
        // Render forecast
        const forecastGrid = document.getElementById('forecastGrid');
        forecastGrid.innerHTML = '';
        
        this.weatherData.forecast.forEach(day => {
            const forecastItem = document.createElement('div');
            forecastItem.className = 'forecast-item';
            
            const iconSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            iconSvg.classList.add('icon', 'forecast-icon');
            this.setWeatherIcon(iconSvg, day.condition);
            
            forecastItem.innerHTML = `
                <div class="forecast-day">${day.day}</div>
                <div class="forecast-temp">${day.temp}°C</div>
            `;
            forecastItem.insertBefore(iconSvg, forecastItem.querySelector('.forecast-temp'));
            
            forecastGrid.appendChild(forecastItem);
        });
    }
    
    renderTrafficData() {
        const trafficList = document.getElementById('trafficList');
        trafficList.innerHTML = '';
        
        this.trafficData.forEach(route => {
            const trafficItem = document.createElement('div');
            trafficItem.className = `traffic-item ${route.status}`;
            
            const statusIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            statusIcon.classList.add('icon', 'status-icon', route.status);
            this.setTrafficIcon(statusIcon, route.status);
            
            trafficItem.innerHTML = `
                <div class="traffic-info">
                    <div class="traffic-route">${route.route}</div>
                    <div class="traffic-description">${route.description}</div>
                </div>
            `;
            
            trafficItem.querySelector('.traffic-info').insertBefore(statusIcon, trafficItem.querySelector('.traffic-route'));
            
            if (route.delay > 0) {
                const delayDiv = document.createElement('div');
                delayDiv.className = 'traffic-delay';
                delayDiv.innerHTML = `
                    <div class="delay-time">+${route.delay} Min</div>
                    <div class="delay-label">Verzögerung</div>
                `;
                trafficItem.appendChild(delayDiv);
            }
            
            trafficList.appendChild(trafficItem);
        });
    }
    
    setWeatherIcon(svgElement, condition) {
        const useElement = document.createElementNS('http://www.w3.org/2000/svg', 'use');
        let iconId, className;
        
        switch (condition) {
            case 'sunny':
                iconId = '#sun-icon';
                className = 'sunny';
                break;
            case 'rainy':
                iconId = '#cloud-rain-icon';
                className = 'rainy';
                break;
            default:
                iconId = '#cloud-icon';
                className = 'cloudy';
        }
        
        useElement.setAttribute('href', iconId);
        svgElement.innerHTML = '';
        svgElement.appendChild(useElement);
        svgElement.className = `icon weather-icon ${className}`;
    }
    
    setTrafficIcon(svgElement, status) {
        const useElement = document.createElementNS('http://www.w3.org/2000/svg', 'use');
        let iconId;
        
        switch (status) {
            case 'normal':
                iconId = '#check-circle-icon';
                break;
            case 'warning':
            case 'critical':
                iconId = '#alert-triangle-icon';
                break;
            default:
                iconId = '#navigation-icon';
        }
        
        useElement.setAttribute('href', iconId);
        svgElement.innerHTML = '';
        svgElement.appendChild(useElement);
    }
    
    setupDHLLogo() {
        const logo = document.getElementById('dhlLogo');
        if (logo && !logo.src.includes('data:') && !logo.complete) {
            // Fallback if logo doesn't load
            logo.onerror = () => {
                logo.style.display = 'none';
                const logoSection = document.querySelector('.logo-section');
                const textLogo = document.createElement('div');
                textLogo.innerHTML = '<strong style="color: var(--dhl-yellow); font-size: 24px;">DHL</strong>';
                logoSection.insertBefore(textLogo, logoSection.firstChild);
            };
        }
    }
    
    updateLastUpdate() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('de-DE');
        document.getElementById('lastUpdate').textContent = timeString;
    }
}

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WeatherTrafficPage();
});