import React from 'react'

const HourlyWeatherCard = ( { hour } ) => {

    const date = new Date(hour.dt * 1000).toLocaleDateString([], {weekday: 'long', month: 'short', day: 'numeric'})
    const time = new Date(hour.dt * 1000).toLocaleDateString([], {hour: '2-digit', minute: '2-digit'})
  return (
   <div className='bg-white shadow-lg rounded-lg p-4 flex 
   flex-col items-center text-center min-w-56'>
       <p className='text-lg font-semibold text-black'>{date}</p>
       <p className='text-lg font-semibold text-black'>{time}</p>
        <div className=" mt-2 bg-blue-100 rounded-full p-2 flex justify-center items-center" > 
                       <img  src={`https://openweathermap.org/img/wn/${hour.weather[0].icon}@2x.png`}
                                alt="Weather Icon "
                                className="w-20 h-20"
         />             
          </div>
          <div >
            <p className='text-2xl font-bolt my-4'>{hour.temp.toFixed(1)}°F</p>
            <p className='text-sm text-gray-600'>{hour.feels_like.toFixed(1)}Ndihet Si</p>
            <p className='text-sm text-gray-600 capitalize'>{hour.weather[0].description}</p>
          </div>
   </div>
  )
}

export default HourlyWeatherCard