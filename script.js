const apiKey = "70d1eadb0e862aef3171391360fd1ef3";
const city = "Sydney";

const baseUrl = "https://api.openweathermap.org";
const endpoint = "/data/2.5/weather";
const url = `${baseUrl}${endpoint}?q=${city}&appid=${apiKey}&units=metric`;

fetch(url)
  .then(async response => {
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`${response.status}: ${errorData.message}`);
    }
    return response.json();
  })
  .then(data => {
    const temp = Math.round(data.main.temp);
    const condition = data.weather[0].description;
    document.getElementById("temp-display").innerText = `Sydney: ${temp}°C (${condition})`;
  })
  .catch(error => {
    console.error("Error fetching weather:", error);
    document.getElementById("temp-display").innerText = `Error: ${error.message}`;
  });
