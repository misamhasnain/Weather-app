let searchInp = document.querySelector("#search");
let searchBtn = document.querySelector("#searchBtn");
let weatherDiv = document.querySelector("#main-div");

// Get Latitude & Longitude from City Name
let fetchLocation = async (city) => {
    try {
        let response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
        );

        let data = await response.json();

        if (!data.results) {
            alert("City not found!");
            return null;
        }

        return data.results[0];
    } catch (error) {
        console.log(error);
    }
};

// Get Weather using Latitude & Longitude
let fetchWeatherInfo = async (latitude, longitude) => {
    try {
        let response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&forecast_days=5&timezone=auto`
        );

        let data = await response.json();

        return data;
    } catch (error) {
        console.log(error);
    }
};

// Render Weather
let renderWeatherInfo = (data, cityName) => {

    let { current_weather, current_weather_units } = data;

    weatherDiv.innerHTML = `
        <h2>${cityName}</h2>

        <p>
            🌡 Temperature :
            ${current_weather.temperature}
            ${current_weather_units.temperature}
        </p>

        <p>
            💨 Wind Speed :
            ${current_weather.windspeed}
            ${current_weather_units.windspeed}
        </p>

        <p>
            🧭 Wind Direction :
            ${current_weather.winddirection}
            °
        </p>

        <p>
            🕒 Time :
            ${current_weather.time}
        </p>
    `;
};





const forecastDiv = document.querySelector("#forecast");

function renderForecast(data) {

    const days = data.daily.time;
    const maxTemp = data.daily.temperature_2m_max;
    const minTemp = data.daily.temperature_2m_min;

    for (let i = 0; i < 5; i++) {

        document.querySelector(`#day${i + 1}`).innerHTML = `
            <h5>${days[i]}</h5>
            <p>🌡 Max: ${maxTemp[i]}°C</p>
            <p>❄ Min: ${minTemp[i]}°C</p>
        `;
    }
}










// Search Button
searchBtn.addEventListener("click", async () => {

    let city = searchInp.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    let location = await fetchLocation(city);

    if (!location) return;

    let weatherData = await fetchWeatherInfo(
        location.latitude,
        location.longitude
    );

    renderWeatherInfo(weatherData, location.name);
    renderForecast(weatherData);

});