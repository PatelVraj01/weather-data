import { useState } from 'react';
import SearchBox from "./SearchBox"
import InfoBox from './infoBox';

export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Delhi",
        feelsLike: 28.53,
        humidity: 65,
        temp: 27.05,
        tempmax: 29.0,
        tempmin: 25.5,
        weather: "Haze",
    });

    let updateInfo = (newinfo)=> {     //rerndering
      setWeatherInfo(newinfo);
    }
    return(
        <div style={{textAlign:"center"}}>
            <h2>Weather Widget</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox {...weatherInfo} />
        </div>
    )
}