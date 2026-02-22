import React from 'react'

export default function Student(props) {
  return (
    <div>
        <h1>Student Info</h1>
        <p>Name:{props.name}</p>
        <p>Dept:{props.dept}</p>
        <p>Year:{props.year}</p>
      
    </div>
  )
}

