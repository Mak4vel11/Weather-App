import React from "react"
import { useState } from "react"

function App() {
  const [coordinates, setCoordinates] = useState({
    latitude: 0,
    longitude: 0
  })

  function handleLocationSearch(e) {

  }

  function handleChange(e) {
    setCoordinates({... coordinates, [e.target.name]: Number(e.target.value)   })
  }
  
  return (
    <div className="w-screen h-screen flex flex-col bg-gradient-to-b from-blue-300 to-white">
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
         name={'longtitude'}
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
    </div>
  )
}

export default App
