fetch(
  "https://api.openweathermap.org/data/2.5/weather?q=bangalore&appid=cd26349cc85e1e70cb9d30b3724497c0&units=metric"
)
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((err) => console.error(err));

class Weather {
  #name;
  #icon;
  #description;
  #temp;
  #humidity;
  #windSpeed;
  constructor(weather) {
    this.#name = weather.name;
    this.#icon = weather.icon;
    this.#temp = weather.temp;
    this.#description = weather.description;
    this.#humidity = weather.humidity;
    this.#windSpeed = weather.windSpeed;
  }

  getName() {
    return this.#name;
  }
  getIcon() {
    return this.#icon;
  }
  getDescription() {
    return this.#description;
  }
  getTemp() {
    return this.#temp;
  }
  getHumidity() {
    return this.#humidity;
  }
  getWindSpeed() {
    return this.#windSpeed;
  }
}

async function fetchWeather(cityWeather) {
  try {
    let res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityWeather}&appid=cd26349cc85e1e70cb9d30b3724497c0&units=metric`
    );
    if (!res.ok) throw new Error("invalid response");
    let data = await res.json();
    if (!data) throw new Error("invalid data");

    return new Weather({
      name: data.name,
      icon: data.weather[0].icon,
      temp: data.main.temp,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
    });
  } catch (error) {
    console.log(error);
  }
}

function DisplayWeather(weather) {
  let report = document.getElementById("weatherReport");
  const iconCode = weather.getIcon();
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  // 🆕 Get weather condition
  const weatherCondition = weather.getDescription().toLowerCase();

  // 🆕 Determine background class
  let bgClass = "";
  if (
    weatherCondition.includes("clear") ||
    weatherCondition.includes("sunny")
  ) {
    bgClass = "sunny-bg";
  } else if (weatherCondition.includes("cloud")) {
    bgClass = "cloudy-bg";
  } else if (
    weatherCondition.includes("rain") ||
    weatherCondition.includes("drizzle")
  ) {
    bgClass = "rainy-bg";
  } else if (weatherCondition.includes("snow")) {
    bgClass = "snowy-bg";
  } else if (weatherCondition.includes("thunder")) {
    bgClass = "stormy-bg";
  } else {
    bgClass = "default-bg";
  }

  report.innerHTML = `
    <div class="report ${bgClass}">
      <h2 class="weatherName">${weather.getName()}</h2>
      <img class="weatherIcon" src="${iconUrl}" alt="weather icon"> 
      <h3 class="weatherTemp">🌡️ ${Math.round(weather.getTemp())}°C</h3> 
      <h4 class="weatherDesp">${weather.getDescription()}</h4> 
      <h5>💧 Humidity: ${weather.getHumidity()}%</h5>
      <h5>💨 Wind: ${weather.getWindSpeed()} m/s</h5>
    </div>
  `;
  report.classList.add("show");
}

let searchInput = document.getElementById("searchCity");
let searchBtn = document.getElementById("searchBtn");
let message = document.getElementById("message");

async function handleSearch() {
  let searchInp = searchInput.value.trim();

  if (!searchInp) {
    message.textContent = "!Enter City Name";
    message.classList.add("warning");
    setTimeout(() => {
      message.textContent = "";
      message.classList.remove("warning");
    }, 3000);
    return;
  }
  searchBtn.disabled = true;
  searchInput.value = "";
  message.textContent = "🌤️ Weather is loading...";
  message.classList.add("loading");
  setTimeout(() => {
    message.textContent = "";
    message.classList.remove("loading");
  }, 300);

  try {
    let weather = await fetchWeather(searchInp);

    if (!weather) {
      message.textContent = "⚠️ Enter the correct City Name";
      message.classList.add("warning");
      setTimeout(() => {
        message.textContent = "";
        message.classList.remove("warning");
      }, 3000);
      return;
    }
    DisplayWeather(weather);
  } catch (error) {
    console.log(error);
  } finally {
    searchBtn.disabled = false;
  }
}

searchBtn.addEventListener("click", handleSearch);

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    handleSearch();
  }
});
