import { useEffect, useState } from 'react'

import Header from './Header';
import Weather from './Weather';
import Days from './Days';

const API_KEY = "db47ab80c485d32c4047faf0d129e809";
const BASE_URL = "https://api.openweathermap.org/data/2.5/forecast";

let isStarted = false;

export default function App() {

    const [cityInput, setCityInput] = useState('')
    const [citiesWeather, setCitiesWeather] = useState([])
    const [selectedDay, setSelectedDay] = useState(0)

    async function fetchWeather(url) {

        try {

            const response = await fetch(url)

            const data = await response.json()

            const city = data.city.name

            // Évite les doublons
            const cityAlreadyExists = citiesWeather.some(
                (cityWeather) =>
                    cityWeather.city === city
            )

            if (cityAlreadyExists) {
                return
            }

            // Filtrage même heure
            const firstForecast = data.list[0]

            const targetHour =
                firstForecast.dt_txt.split(' ')[1]

            const filteredForecasts = data.list.filter((forecast) =>
                forecast.dt_txt.includes(targetHour)
            )

            // Transformation
            const formattedForecasts = filteredForecasts.map((forecast) => {

                const date = new Date(forecast.dt_txt)

                return {

                    day: date.toLocaleDateString('fr-FR', {
                        weekday: 'long'
                    }),

                    city: city,

                    temperature: Math.round(forecast.main.temp),

                    wind: forecast.wind.speed,

                    windDirection: forecast.wind.deg,

                    icon: forecast.weather[0].id
                }
            })

            // Ajout d'une nouvelle ville
            setCitiesWeather((prev) => [
                ...prev,
                {
                    city,
                    forecasts: formattedForecasts
                }
            ])

        } catch(error) {

            console.error(error)

        }
    }

    async function getLocationAndFetch() {

        navigator.geolocation.getCurrentPosition(async (position) => {

            const lat = position.coords.latitude
            const lon = position.coords.longitude

            const url =
                `${BASE_URL}?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`

            fetchWeather(url)

        })
    }

    function handleSearch(e) {

        e.preventDefault()

        if (!cityInput.trim()) {
            return
        }

        const url =
            `${BASE_URL}?q=${cityInput}&units=metric&appid=${API_KEY}`

        fetchWeather(url)

        setCityInput('')
    }

    useEffect(() => {
        if(!isStarted){
          isStarted = true;
          getLocationAndFetch();
        }
    }, [])

return (
    <div className="App">

        <Header />

        <div className="row">

            <div className="col s12 m6 push-m3">

                <form onSubmit={handleSearch}>

                    <input
                        className="city-input"
                        type="text"
                        placeholder="Entrez une ville"

                        value={cityInput}

                        onChange={(e) =>
                            setCityInput(e.target.value)
                        }
                    />

                    <button type="submit">
                        Rechercher
                    </button>

                </form>

                {/* CONTENEUR GÉNÉRAL CONSERVÉ */}
                <div className="weather card blue-grey darken-1">

                    {citiesWeather.map((cityWeather) => (

                        <div
                            key={cityWeather.city}
                            className="city-weather"
                        >

                            <Weather
                                weather={
                                    cityWeather.forecasts[selectedDay]
                                }
                            />

                            <Days
                                forecasts={cityWeather.forecasts}

                                selectedDay={selectedDay}

                                setSelectedDay={setSelectedDay}
                            />

                        </div>

                    ))}

                </div>

            </div>

        </div>

    </div>
)
}
