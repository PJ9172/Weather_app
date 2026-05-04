const form = document.querySelector("#weather-form");
const input = document.querySelector("#city-input");
const statusEl = document.querySelector("#status");
const card = document.querySelector("#weather-card");
const submitButton = form.querySelector("button");

const fields = {
    city: document.querySelector("#city-name"),
    condition: document.querySelector("#condition"),
    description: document.querySelector("#description"),
    temperature: document.querySelector("#temperature"),
    feelsLike: document.querySelector("#feels-like"),
    humidity: document.querySelector("#humidity"),
    wind: document.querySelector("#wind"),
    pressure: document.querySelector("#pressure")
};

function setStatus(message, isError = false) {
    statusEl.textContent = message;
    statusEl.classList.toggle("error", isError);
}

function titleCase(value) {
    return value
        .split(" ")
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

function renderWeather(data) {
    const weather = data.weather?.[0] || {};
    const main = data.main || {};
    const wind = data.wind || {};
    const condition = (weather.main || "Weather").toLowerCase();

    fields.city.textContent = [data.name, data.sys?.country].filter(Boolean).join(", ") || "Unknown city";
    fields.condition.textContent = weather.main || "Weather";
    fields.description.textContent = titleCase(weather.description || "Current conditions");
    fields.temperature.textContent = Math.round(main.temp ?? 0);
    fields.feelsLike.innerHTML = `${Math.round(main.feels_like ?? 0)}&deg;C`;
    fields.humidity.textContent = `${main.humidity ?? "--"}%`;
    fields.wind.textContent = `${wind.speed ?? "--"} m/s`;
    fields.pressure.textContent = `${main.pressure ?? "--"} hPa`;

    document.body.dataset.weather = condition;
    card.hidden = false;
    setStatus("Latest weather loaded.");
}

async function fetchWeather(city) {
    submitButton.disabled = true;
    card.hidden = true;
    setStatus(`Looking up ${city}...`);

    try {
        const response = await fetch(`/get_weather/${encodeURIComponent(city)}`);
        const data = await response.json();

        if (!response.ok || String(data.cod) !== "200") {
            throw new Error(data.message || "Could not load weather for that city.");
        }

        renderWeather(data);
    } catch (error) {
        document.body.dataset.weather = "";
        setStatus(error.message || "Something went wrong.", true);
    } finally {
        submitButton.disabled = false;
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const city = input.value.trim();

    if (city) {
        fetchWeather(city);
    }
});

fetchWeather(input.value.trim());
