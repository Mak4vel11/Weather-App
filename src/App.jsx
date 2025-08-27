import React from "react"
import { useState } from "react"
import axios from "axios"
import { CurrentWeatherCard } from "./components/CurrentWeatherCard"
import HourlyWeatherCard from "./components/HourlyWeatherCard"
import DailyWeatherCard from "./components/DailyWeatherCard"
import Map from "./components/Map"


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
  const [activeTab, setActiveTab] = useState("hourly")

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
      <h3 className="text-2xl font-semibold text-gray-800 text-center mt-16">Kerko Gjatesine / Gjeresine</h3>
      <div className=" mt-2 mx-auto p-6 bg-white shadow-md rounded-lg">
        <div className="text-2xl font-semibold text-gray-800 text-center mb-3 ">Shiko motin , kudo ne bote 😀 ! </div>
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
      <>
      <div className="mt-16 flex flex-row justify-center space-x-12 ">
      <div >
        <h3 className="
        text-2xl font-semibold text-grey-800 text-center mb-4
        "> 
          Moti  </h3>
      <CurrentWeatherCard weatherData={currentData} timezone={timezone}/>
      </div>
      <div>
           <h3 className="
        text-2xl font-semibold text-grey-800 text-center mb-4
        ">  Lokacjoni i Hartes </h3>
        <Map latitude={coordinates.latitude} longitude={coordinates.longitude}/>
      </div>
      </div>
      <div className="flex justify-center space-x-4 mb-6 mt-24">
        <button  className={`px-4 py-2 rounded-md ${activeTab === "hourly" ? "bg-blue-500 text-white" : " bg-gray-200 text-gray-700"}`} onClick={() => setActiveTab('hourly')}>Parashikimi / Ore</button>
        <button className={`px-4 py-2 rounded-md ${activeTab === "daily" ? "bg-blue-500 text-white" : " bg-gray-200 text-gray-700"}`} onClick={() => setActiveTab('daily')}>Parashikimi / Dite</button>
      </div>
      <div className="flex justify-center mg-48">
        {activeTab === 'hourly' && (
            <div className="overflow-x-scroll flex w-10/12 space-x-4 p-4">
              {hourlyData.map((hour, index) => (
               <HourlyWeatherCard hour={hour} key={index} />
              ))}
            </div>
            
          )}
          {activeTab === 'daily' && (
            <div className="overflow-x-scroll flex w-10/12 space-x-4 p-4">
              {dailyData.map((day, index) => (
               <DailyWeatherCard day={day} key={index} />
              ))}
            </div>
          )}
      </div>
      </>
    }
    </div>
  )
}

export default App
