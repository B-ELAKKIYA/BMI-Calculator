import React from 'react'
import cars from './car';
export default function Car() {
  return (
    <div>
        <h1>Car Info</h1>
        {
            cars.map((car,index)=>(
            <article key={index}>
            <img src={car.url} height={150} width={150} alt='cars'></img>
             <p>{car.name}</p>
             <p>{car.colour}</p>
             </article>
           ))
        }
      
    </div>
  )
}
