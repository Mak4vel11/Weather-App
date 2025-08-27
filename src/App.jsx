import React from "react"
import { useState } from "react"
import axios from "axios"
import { CurrentWeatherCard } from "./components/CurrentWeatherCard"

const API_KEY= "1cc615d46c4de302dbd2c9d3a4ae590f"

function App() {
  const [coordinates, setCoordinates] = useState({
    latitude: 0,
    longitude: 0
  })

  const [currentData, setCurrentData] =useState({})
  const [hourlyData, setHourlyData] =useState([])
  const [dailyData, setDailyData] =useState([])
  const [loading, setLoading] = useState(true)
  const [timezone, setTimeZone] = useState("")

  async function handleLocationSearch(e) {
  e.preventDefault()

  let response = await axios.get(`https://api.openweathermap.org/data/3.0/onecall?lat=${coordinates.latitude}&lon=${coordinates.longitude}&units=imperial&appid=${API_KEY}`)
    setCurrentData(response.data.current)
    setHourlyData(response.data.hourly)
    setDailyData(response.data.daily)
    setTimeZone(response.data.timezone)
    setLoading(false)
}

  function handleChange(e) {
    setCoordinates({... coordinates, [e.target.name]: Number(e.target.value)   })
  }
  
  return (
    <div className=" text-black w-screen h-screen flex flex-col bg-gradient-to-b from-blue-300 to-white">
      <div className="mx-auto p-6 bg-white shadow-md rounded-lg">
        <form onSubmit={handleLocationSearch} className="space-y-4">
        <input
        placeholder={'Gjeresia'} 
        onChange={handleChange}
        name={'latitude'}
        type="number"
        step='0.01'
        //allow to have decimels 
        required
        min='-90'
        max='90'
        className="
        text-black  w-full p-3 border border-gray-300
          rounded-md focus:outline-none focus:ring-2
          focus:ring-blue-400
        "/>
        <input 
        placeholder={'Gjatesia'}
         onChange={handleChange}
         name={'longitude'}
         type="number"
        step='0.01'
        required
        min='-180'
        max='180'
        className="
         text-black w-full p-3 border border-gray-300
          rounded-md focus:outline-none focus:ring-2
          focus:ring-blue-400"
        />
        <button type="submit" className="
        text-black w-full bg-blue-500 text-white 
        font-semibold rounded-md hover:bg-blue-600 py-3
        ">Kerko</button>
        </form>
      </div>
      {!loading &&
    <CurrentWeatherCard weatherData={currentData} timezone={timezone}/>
    }
    </div>
  )
}

export default App
