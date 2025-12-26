import { Marker,MapContainer, TileLayer, Popup } from "react-leaflet";
import React, { useRef } from "react";
import "leaflet/dist/leaflet.css"
import { useLoaderData } from "react-router";
export default function Coverage() {
    const wareHouseData=useLoaderData();
    // console.log(wareHouseData);
    const mapRef= useRef(null);
    const handleSearch=e=>{
        e.preventDefault();
        let searchDistrict= e.target.district.value;
        searchDistrict= wareHouseData.find(c=>c.district.toLowerCase().includes(searchDistrict.toLowerCase()));
        if(searchDistrict)
        {
            const location=[searchDistrict.latitude, searchDistrict.longitude];
            console.log(location);
            mapRef.current.flyTo(location,14);
        }
    }
  return (
    <div className="rounded-2xl bg-white w-full p-8 my-10">
      <div>
        <h1 className="text-2xl font-bold">We are available in 64 district</h1>
      </div>
      <div>
        <div>
            <form onSubmit={handleSearch}>
          <label className="input validator join-item">
            
            <input type="text" placeholder="district name" required name="district"/>
            <button className="btn btn-neutral join-item">Search</button>
          </label>
          </form>
          <div className="validator-hint hidden">search city</div>
        </div>
      </div>
      <div className="border w-full h-[800px]">
        <MapContainer
          center={[23.8103,90.4125 ]}
          zoom={8}
          scrollWheelZoom={false}
          className="h-[800px]"
          ref={mapRef}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
         {wareHouseData.map((data,index)=>{
            return  <Marker key={index} position={[data.latitude, data.longitude]}
>
            <Popup>
              Name: {data.district} <br />Service Area: {data.covered_area.join(',')}
            </Popup>
          </Marker>
         })}
        </MapContainer>
      </div>
    </div>
  );
}
