import React from 'react'

const HourlyWeatherCard = ( { hour } ) => {
  return (
   <div className='bg-white shadow-lg rounded-lg p-4 flex 
   flex-col items-center text-center min-w-56'>
       <p>Data</p>
       <p>Ora</p>
   </div>
  )
}

export default HourlyWeatherCard