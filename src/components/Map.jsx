import React from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import { useEffect } from 'react'
import 'leaflet/dist/leaflet.css'

function MapUpdater({latitude, longitude}) {
    const map = useMap()
 
    useEffect(() => {
        map.setView([latitude, longitude], 3)
    }, [map, latitude, longitude])
}

const Map =  ({ latitude, longitude }) => {
  return (
   <div>
        <MapContainer center={[latitude, longitude]}
        zoom={3}
        style={{height: '500px', width: '600px'}}
        >
            <TileLayer 
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[latitude, longitude]}>
                    <Popup>
                        Gjatesia {latitude} dhe Gjeresia {longitude}
                    </Popup>
            </Marker>
            <MapUpdater latitude={latitude} longitude={longitude}/>
        </MapContainer>
   </div>
  )
}

export default Map