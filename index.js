let city_input = document.getElementById("cityInput");
let search_button = document.getElementById("searchBtn");

let weather_card = document.getElementById("weatherCard");
let error_msg = document.getElementById("errorMsg");

let favorites_list = document.getElementById("favoritesList");
let theme_button = document.getElementById("themeBtn");

const API_KEY = "0021e69bd0aa10c7fa127a909e16eace";

// SEARCH WEATHER
search_button.addEventListener("click", async function () {

    let city = city_input.value;

    if (!city.trim()) {
        return;
    }

    let data = await getweather(city);

    if (data) {
        setweather(data);
    }

});

// GET WEATHER INFO
async function getweather(city) {

    try {

        let url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        let response = await fetch(url);

        if (!response.ok) {
            let error = await response.json();
            console.log(error);
            throw new Error(error.message);
        }

        let data = await response.json();

        return data;

    } catch (error) {

        error_msg.textContent = error.message;
        error_msg.style.display = "block";
        weather_card.style.display = "none";

        return null;

    }

}

// SHOW WEATHER
function setweather(data) {

    weather_card.innerHTML = "";

    let div = document.createElement("div");

    div.innerHTML = `
        <h2>${data.name}</h2>
        <h1>${data.main.temp}°C</h1>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind: ${data.wind.speed} m/s</p>
        <button id="favoriteBtn">Add Favorite</button>
    `;

    weather_card.appendChild(div);

    weather_card.style.display = "block";
    error_msg.style.display = "none";

    document.getElementById("favoriteBtn").addEventListener("click", function () {
        addFavorite(data.name);
    });

}

// FAVOURITE ADDING
function addFavorite(city) {

    let stored = JSON.parse(localStorage.getItem("favorites")) || [];

    if (stored.includes(city)) {
        alert("Already added!");
        return;
    }

    stored.push(city);

    localStorage.setItem("favorites", JSON.stringify(stored));

    loadFavorites();

}

// LOAD FAVORITES
function loadFavorites() {

    let stored = JSON.parse(localStorage.getItem("favorites")) || [];

    favorites_list.innerHTML = "";

    for (let i = 0; i < stored.length; i++) {

        let div = document.createElement("div");

        div.classList.add("favorite-card");

        div.innerHTML = `
            <span>${stored[i]}</span>
            <button class="remove-btn">Remove</button>
        `;

        favorites_list.appendChild(div);

        let remove_btn = div.querySelector(".remove-btn");

        remove_btn.addEventListener("click", function () {

            stored.splice(i, 1);

            localStorage.setItem("favorites", JSON.stringify(stored));

            loadFavorites();

        });

        div.querySelector("span").addEventListener("click", function () {
            searchWeather(stored[i]);
        });

    }

}

// SEARCH FAVORITE CITY
async function searchWeather(city) {

    let data = await getweather(city);

    if (data) {
        setweather(data);
    }

}

// THEME CHANGE
theme_button.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        theme_button.textContent = "☀️ Light";
    } else {
        theme_button.textContent = "🌙 Dark";
    }

});

// LOAD SAVED FAVORITES
loadFavorites();