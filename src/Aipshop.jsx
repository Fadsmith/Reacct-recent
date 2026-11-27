import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom'

const Aipshop = () => {
  const[ourData, setData]=useState([])
  const[loading, setloading]=useState(true)
   

  useEffect(()=> {
    const getDatafromApi =() =>{
      try {
        fetch('https://jsonplaceholder.typicode.com/posts')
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
    <div>
      <h1>This is your aipshop page</h1>
      {loading ? <h1>Loading .......</h1> :  
      <ul className='flex flex-wrap gap-3 justify-between'>
        {ourData.map((eachData)=>(
          <li key={eachData.id} className='p-4 bg-blue-400 text-center w-[300px]'>
            <p> {eachData.id}</p>
          <p className='font-bold'>  {eachData.title} </p>
          <p>{eachData.body}</p>

          </li>

        ))}
      </ul>}
     
    </div>
  )
}

export default Aipshop
