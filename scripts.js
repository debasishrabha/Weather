const apiKey = "632aa1e4e9477461b8e2b08a699d6ed6";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const locationButton = document.getElementById('get-location');

async function checkWeather(city = null, lat = null, lon = null) {
    let url;
    if (city) {
        url = `${apiUrl}&q=${city}&appid=${apiKey}`;
    } else if (lat && lon) {
        url = `${apiUrl}&lat=${lat}&lon=${lon}&appid=${apiKey}`;
    } else {
        console.error("No city or coordinates provided.");
        return;
    }

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Location not found");
        }
        const data = await response.json();
        console.log(data);

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temperature").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity span").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind span").innerHTML = data.wind.speed + " km/h";

        switch (data.weather[0].main) {
            case "Clouds":
                weatherIcon.src = "image/cloudy.png";
                break;
            case "Mist":
                weatherIcon.src = "image/foggy.png";
                break;
            case "Rain":
                weatherIcon.src = "image/rain.png";
                break;
            case "Haze":
                weatherIcon.src = "image/haze.png";
                break;
            case "Snow":
                weatherIcon.src = "image/snowy.png";
                break;
            case "Clear":
                weatherIcon.src = "image/sunny.png";
                break;
            default:
                weatherIcon.src = "image/default.png";
        }

        document.querySelector(".error").style.display = "none";
    } catch (error) {
        document.querySelector(".error").style.display = "block";
        console.error(error);
    }
}

// Automatically check weather on page load using geolocation
document.addEventListener("DOMContentLoaded", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;
                checkWeather(null, latitude, longitude);
            },
            (error) => {
                console.warn("Location access denied or unavailable. Using default location.");
                checkWeather("New Delhi");
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    } else {
        console.warn("Geolocation not supported. Using default location.");
        checkWeather("New Delhi");
    }
});

// Search by city name
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

// Get weather by current location on button click
locationButton.addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;
                checkWeather(null, latitude, longitude);
            },
            (error) => {
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        alert("You denied the request for location access.");
                        break;
                    case error.POSITION_UNAVAILABLE:
                        alert("Location information is unavailable.");
                        break;
                    case error.TIMEOUT:
                        alert("The request to get your location timed out.");
                        break;
                    default:
                        alert("An unknown error occurred.");
                        break;
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    } else {
        alert("Geolocation is not supported by your browser.");
    }
});
