const city = "Sydney";
const latitude = -33.87;
const longitude = 151.21;

const baseUrl = "https://api.open-meteo.com";
const endpoint = "/v1/forecast";

const url = `${baseUrl}${endpoint}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`;

const weatherConditions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Heavy drizzle",
    61: "Light rain",
    63: "Moderate rain",
    65: "Heavy rain",
    80: "Light rain showers",
    81: "Moderate rain showers",
    82: "Heavy rain showers",
    95: "Thunderstorm"
};

fetch(url)
    .then(async response => {
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`${response.status}: ${errorData.reason}`);
        }

        return response.json();
    })
    .then(data => {
        const temp = Math.round(data.current.temperature_2m);
        const condition = weatherConditions[data.current.weather_code] || "Unknown";

        document.getElementById("temp-display").innerText = `${city}: ${temp}°C (${condition})`;
    })
    .catch(error => {
        console.error("Error fetching weather:", error);
        document.getElementById("temp-display").innerText = `Error: ${error.message}`;
    });
