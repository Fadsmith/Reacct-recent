 import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom'

const Aipshop = () => {
  const[ourData, setData]=useState([])
  const[loading, setloading]=useState(true)
   

  useEffect(()=> {
    const getDatafromApi =() =>{
      try {
        fetch('https://jsonplaceholder.typicode.com/photos')
        .then(response => response.json())
        .then(data => { 
          const mindat = data.slice(0,29)
          console.log(mindat)
          setData(mindat)
          setloading(false)
        })
        
     
      } catch (error) {
        console.log(error)
      }
     }

    getDatafromApi()
    },[])
return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">This is your aipshop page</h1>

      {loading ? (
        <p className="text-lg">Loading.......</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {ourData.map((eachData) => (
            <li
              key={eachData.id}
              className="p-4 bg-blue-400 text-center rounded-lg flex flex-col items-center gap-2"
            >
              {eachData.thumbnailUrl && (
                <img
                  src={eachData.thumbnailUrl}
                  alt={eachData.title}
                  className="w-24 h-24 object-cover rounded"
                />
              )}
              <p className="font-medium">{eachData.title}</p>
       
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Aipshop