import cloudyIcon from './assets/icons/cloudy.svg';
import cloudySunIcon from './assets/icons/cloudy-sun.svg';
import rainyIcon from './assets/icons/rainy.svg';
import snowyIcon from './assets/icons/snowy.svg';
import stormIcon from './assets/icons/storm.svg';
import sunIcon from './assets/icons/sun.svg';
import thunderIcon from './assets/icons/thunder.svg';
import windyIcon from './assets/icons/windy.svg';

const icons = {
    Clouds: cloudyIcon,
    cloudSun: cloudySunIcon,
    Rain: rainyIcon,
    Snow: snowyIcon,
    Storm: stormIcon,
    Clear: sunIcon,
    Thunderstorm: thunderIcon,
    Wind: windyIcon
}

const iconsB = {
    200: thunderIcon,
    201: thunderIcon,
    202: thunderIcon,
    210: thunderIcon,
    211: thunderIcon,
    212: thunderIcon,
    221: thunderIcon,
    230: thunderIcon,
    231: thunderIcon,
    232: thunderIcon,

    300: rainyIcon,
    301: rainyIcon,
    302: rainyIcon,
    310: rainyIcon,
    311: rainyIcon,
    312: rainyIcon,
    313: rainyIcon,
    314: rainyIcon,
    321: rainyIcon,

    500: rainyIcon, 
    501: rainyIcon,
    502: rainyIcon,
    503: rainyIcon,
    504: rainyIcon,
    511: snowyIcon,
    520: rainyIcon,
    521: rainyIcon,
    522: rainyIcon,
    531: rainyIcon,

    600: snowyIcon,
    601: snowyIcon,
    602: snowyIcon,
    611: snowyIcon,
    612: snowyIcon,
    613: snowyIcon,
    615: snowyIcon,
    616: snowyIcon,
    620: snowyIcon,
    621: snowyIcon,
    622: snowyIcon,

    701: windyIcon,
    711: windyIcon,
    721: windyIcon,
    731: windyIcon,
    741: windyIcon,
    751: windyIcon,
    761: windyIcon,
    762: windyIcon,
    771: windyIcon,
    781: stormIcon,

    800: sunIcon,
    801: cloudySunIcon,
    802: cloudyIcon,
    803: cloudyIcon,
    804: cloudyIcon,
}

export default function Weather({weather}) {
    return (
        <div className="card-content white-text">
            <span className="card-title">{weather.city}</span>
            <p><img src={iconsB[weather.icon]}/></p>
            <span className="temperature">{weather.temperature}°</span>
            <div className="wind">Vent {weather.wind} ({weather.windDirection}°)</div>
        </div>
    )
}