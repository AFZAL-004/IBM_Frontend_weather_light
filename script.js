const apiKey = "777ad3ee49168a3b01d7f366c6c07452"; // Replace with your API key
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const weatherInfo = document.getElementById("weatherInfo");

async function fetchWeather(city) {
    try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
        console.log("Fetching:", url); // <--- Debug log
        const response = await fetch(url);
        const data = await response.json();
        console.log("Response:", data); // <--- Debug log

        if (data.cod === "404") {
            alert("City not found!");
            return;
        }

        if (data.cod !== 200) {
            alert("API Error: " + data.message);
            return;
        }

        displayWeather(data);
    } catch (error) {
        console.error("Error fetching weather:", error);
        alert("Unable to fetch weather data.");
    }
}


function displayWeather(data) {
    weatherInfo.classList.remove("hidden");
    document.getElementById("cityName").textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
    document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById("condition").textContent = data.weather[0].description.toUpperCase();
    document.getElementById("feelsLike").textContent = `${Math.round(data.main.feels_like)}°C`;
    document.getElementById("humidity").textContent = data.main.humidity;
    document.getElementById("windSpeed").textContent = data.wind.speed;
}

// Search button click
searchBtn.addEventListener("click", () => {
    if (cityInput.value.trim() !== "") {
        fetchWeather(cityInput.value);
    }
});

// Geolocation button click
locationBtn.addEventListener("click", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async position => {
            const { latitude, longitude } = position.coords;
            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`;
            const response = await fetch(url);
            const data = await response.json();
            displayWeather(data);
        }, () => alert("Location access denied."));
    } else {
        alert("Geolocation is not supported by your browser.");
    }
});
