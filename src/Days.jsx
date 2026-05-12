export default function Days({
    forecasts,
    selectedDay,
    setSelectedDay
}) {

    return (
        <div className="card-action">

            {forecasts.map((forecast, index) => (

                <a
                    key={forecast.day}
                    onClick={(e) => {
                        e.preventDefault()
                        setSelectedDay(index)
                    }}
                    style={{
                        fontWeight:
                            selectedDay === index
                                ? 'bold'
                                : 'normal'
                    }}
                >
                    {forecast.day}
                </a>

            ))}

        </div>
    )
}