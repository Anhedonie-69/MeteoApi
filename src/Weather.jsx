import sunIcon from './assets/icons/sun.svg';

export default function Weather() {
    return (
        <div className="card-content white-text">
            <span className="card-title">Lyon</span>
            <p><img src={sunIcon}/></p>
            <span className="temperature">15°</span>
            <div className="wind">Vent 1km/h (360°)</div>
        </div>
    )
}