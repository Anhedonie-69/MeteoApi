import { useEffect, useState } from 'react'

import Header from './Header';
import Weather from './Weather';
import Days from './Days';

const API_KEY = "db47ab80c485d32c4047faf0d129e809";
const BASE_URL = "https://api.openweathermap.org/data/2.5/forecast";

export default function App() {
  const [cityInput, setCityInput] = useState('')
  const [forecasts, setForecasts] = useState([]);
  const [weather, setWeather] = useState(null);
  const [selectedDay, setSelectedDay] = useState(0);

  async function fetchWeather(url) {

    try {
        // 3. Fetch API
        const response = await fetch(url)
        const data = await response.json()

        console.log(data)

        // 4. Ville globale
        const city = data.city.name

        // 5. Filtrage
        const firstForecast = data.list[0]

        const targetHour = firstForecast.dt_txt.split(' ')[1]

        const filteredForecasts = data.list.filter((forecast) =>
          forecast.dt_txt.includes(targetHour)
        )

        // 6. Transformation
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

        setForecasts(formattedForecasts)
        console.log(formattedForecasts)

    } catch (error) {
        console.error(error)
    }
  }

  async function getLocationAndFetch(){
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

    const url =
        `${BASE_URL}?q=${cityInput}&units=metric&appid=${API_KEY}`

    fetchWeather(url)
  }

  useEffect(() => {

    getLocationAndFetch()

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
                onChange={(e) => setCityInput(e.target.value)}
              />
              <button type="submit">
                Rechercher
              </button>
            </form>
            <div className="weather card blue-grey darken-1">
                  {forecasts.length > 0 &&
                      <Weather weather={forecasts[selectedDay]} />
                  }
              <Days 
                forecasts={forecasts}
                selectedDay={selectedDay}
                setSelectedDay={setSelectedDay}
              />
            </div>
          </div>
        </div>
      </div>
  )
}
