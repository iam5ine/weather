const apiKey = "2ac6800b13b31fb32f90729744326b20"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&lang=ru";

const searchInput = document.querySelector(".search-box input");
const searchButton = document.querySelector(".search-box button");

async function checkWeather(city) {
    const weatherCard = document.querySelector(".weather-card");
    
    try {
        const response = await fetch(`${apiUrl}&q=${city}&appid=${apiKey}`);
        console.log("Статус ответа:", response.status);
        
        if (response.status === 401) {
            weatherCard.innerHTML = '<p class="error">Че то с ключом</p>';
            return;
        }
        if (response.status === 404) {
            weatherCard.innerHTML = '<p class="error">Город не найден!</p>';
            return;
        }
        if (!response.ok) {
            weatherCard.innerHTML = '<p class="error">Данные не получены!</p>';
            return;
        }
 
        const data = await response.json();
        console.log("Данные API:", data); 

        if (data && data.main && data.name) {
            weatherCard.innerHTML = `
                <img src="http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="${data.weather[0].description}">
                <h2 class="city">${data.name}</h2>
                <p class="temp">Температура: ${Math.round(data.main.temp)}°C</p>
                <p class="feels-like">Ощущается: ${Math.round(data.main.feels_like)}°C</p>
                <p class="description">Погода: ${data.weather[0].description}</p>
                <p class="humidity">Влажность: ${data.main.humidity}%</p>
                <p class="wind">Ветер: ${data.wind.speed} м/с</p>
            `;
        } else {
            weatherCard.innerHTML = '<p class="error">Данные не получены!</p>';
        }
    } catch (error) {
        console.error("Ошибка:", error);
        weatherCard.innerHTML = '<p class="error">Че то не так. Попробуйте снова.</p>';
    }
}

searchButton.addEventListener('click', () => {
    const city = searchInput.value.trim();
    if (city) {
        checkWeather(city);
        searchInput.value = '';
    } else {
        document.querySelector(".weather-card").innerHTML = '<p class="error">Введите название города!</p>';
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = searchInput.value.trim();
        if (city) {
            checkWeather(city);
            searchInput.value = '';
        } else {
            document.querySelector(".weather-card").innerHTML = '<p class="error">Введите название города!</p>';
        }
    }
});