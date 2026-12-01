import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react";
import './WeatherApp.css'

export default function WeatherApp() {
    let [weatherInfo, setWeatherInfo] = useState(
        {
            city : "Delhi",
            feelsLike : 15.75,
            temp : 15.96,
            temp_max : 19.05,
            temp_min : 15.96,
            humidity : 47,
            weather : "mist"
        }
    );

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }
    return (
        <div className="container">
            <h1>Weather App</h1>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info = {weatherInfo}/>
        </div>
    );
}