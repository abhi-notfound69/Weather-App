const cityInput = document.querySelector(".city-search");
const searchBtn = document.querySelector(".search-btn");

const locationValue = document.querySelector(".location-text");
const currentDate = document.querySelector(".current-date");
const weatherConitionIMG = document.querySelector('.weatherCondition-IMG');
const temperatureValue = document.querySelector('.temperature-txt');
const conditionValue = document.querySelector('.condition-text');
const humidityValue = document.querySelector('.humidity-value-text');
const windSpeedValue = document.querySelector('.windspeed-value');
const forecastInfoContainer = document.querySelector('.forecast-section');

const apiKey = "c2a9cb50605b904cfcc6380e45a15c2f";

// ------------------------------
// Helpers
// ------------------------------
const clearInput = () => (cityInput.value = "");

const formatDate = (dateStr) =>
	new Date(dateStr).toLocaleDateString("en-GB", {
		day: "2-digit",
		month: "short",
	});

// ------------------------------
// Events
// ------------------------------
function handleSearch() {
	const city = cityInput.value.trim();
	if (!city) return;
	getWeatherInfo(city);
	clearInput();
}

searchBtn.addEventListener("click", handleSearch);
cityInput.addEventListener("keydown", (e) => e.key === "Enter" && handleSearch());

// ------------------------------
// API Fetcher
// ------------------------------
async function getFetchData(endPoint, city) {
	const apiURL = `https://api.openweathermap.org/data/2.5/${endPoint}?q=${city}&appid=${apiKey}&units=metric`;
	try {
		const response = await fetch(apiURL);
		if (!response.ok) throw new Error("City not found");
		return await response.json();
	} catch (err) {
		alert(err.message);
		return null;
	}
}

// ------------------------------
// Icon Mapper
// ------------------------------
function getWeatherIcon(id) {
	if (id >= 200 && id <= 232) return "thunderstorm.svg";
	if (id >= 300 && id <= 321) return "drizzle.svg";
	if (id >= 500 && id <= 531) return "rain.svg";
	if (id >= 600 && id <= 622) return "snow.svg";
	if (id >= 701 && id <= 781) return "atmosphere.svg";
	if (id === 800) return "clear.svg";
	if (id >= 801 && id <= 804) return "clouds.svg";
	return "default.svg";
}

// ------------------------------
// Weather Info
// ------------------------------
async function getWeatherInfo(city) {
	const weatherData = await getFetchData("weather", city);
	if (!weatherData) return;

	const {
		name,
		main: { temp, humidity },
		weather: [{ id, main }],
		wind: { speed },
		dt,
		timezone,
	} = weatherData;

	locationValue.textContent = name;
	temperatureValue.textContent = `${Math.round(temp)}°C`;
	conditionValue.textContent = main;
	humidityValue.textContent = `${humidity} %`;
	windSpeedValue.textContent = `${speed} M/s`;
	weatherConitionIMG.src = `./assets/weatherIMG/weather/${getWeatherIcon(id)}`;

	// local date & time
	const localTime = new Date((dt + timezone) * 1000);
	currentDate.textContent = localTime.toLocaleDateString("en-GB", {
		weekday: "short",
		month: "short",
		day: "numeric",
	});

	await loadForecast(city);
}

// ------------------------------
// Forecast Data
// ------------------------------
async function loadForecast(city) {
	const forecastData = await getFetchData("forecast", city);
	if (!forecastData) return;

	const timetaken = "12:00:00";
	const todayDate = new Date().toISOString().split("T")[0];

	forecastInfoContainer.innerHTML = ""; // clear old forecast

	forecastData.list.forEach((item) => {
		if (item.dt_txt.includes(timetaken) && !item.dt_txt.includes(todayDate)) {
			renderForecastItem(item);
		}
	});
}

// ------------------------------
// Render Forecast Item
// ------------------------------
function renderForecastItem({ dt_txt, weather: [{ id }], main: { temp } }) {
	const forecastItem = `
		<div class="weatherForeCast">
			<h5 class="date-day regular-text">${formatDate(dt_txt)}</h5>
			<img src="assets/weatherIMG/weather/${getWeatherIcon(id)}" class="forecast-IMG">
			<h5 class="temperory-txt regular-text">${Math.round(temp)}°C</h5>
		</div>
	`;
	forecastInfoContainer.insertAdjacentHTML("beforeend", forecastItem);
}
