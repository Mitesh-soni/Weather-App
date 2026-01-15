const ApiKey = "42b36ad407bab265378bc953a66aae75"
const ApiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric"

const searchBox = document.querySelector(".search input")
const searchbtn = document.querySelector(".search button")
const WeatherIcon = document.querySelector(".weather-icon")

async function ChackWeather(city) {
    const urlWithCity = `${ApiUrl}&q=${city}&appid=${ApiKey}`;
    const response = await fetch(urlWithCity);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block"
        document.querySelector(".weather").style.display = "none"
    }

    else{
        var Data = await response.json()
        console.log(Data);
    
        document.querySelector(".temp").innerHTML = Math.round(Data.main.temp) + "°C"
        document.querySelector(".city").innerHTML = Data.name
        document.querySelector(".humidity").innerHTML = Data.main.humidity + "%"
        document.querySelector(".wind").innerHTML = Data.wind.speed + " Kmph"
    
        if (Data.weather[0].main == "Clouds") {
            WeatherIcon.src = "img/clouds.png"
        } 
    
        else if (Data.weather[0].main == "Clear") {
            WeatherIcon.src = "img/clear.png"
        }
    
        else if (Data.weather[0].main == "Drizzle") {
            WeatherIcon.src = "img/drizzle.png"
        }
    
        else if (Data.weather[0].main == "Mist") {
            WeatherIcon.src = "img/mist.png"
        }
    
        else if (Data.weather[0].main == "Rain") {
            WeatherIcon.src = "img/rain.png"
        }
    
        document.querySelector(".weather").style.display = "block"
        document.querySelector(".error").style.display = "none"
    }
}

searchbtn.addEventListener("click", () => {
    ChackWeather(searchBox.value)
})
