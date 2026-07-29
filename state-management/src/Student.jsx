import React, { useState } from 'react'

const Student = () => {
    const[student, setStudent]= useState({
        name : "John",
        grade : "A",
        city : "Patiala"
    })

    const changeCity = () => {
        setStudent({
            name : "Maninder",
            grade : "O",
            city : "Sangrur"
        })
    }
  return (
    <div>
        <h1>Name : {student.name}</h1>
        <p>Grade : {student.grade}</p>
        <p>City : {student.city}</p>
        <button onClick={changeCity}>Change City</button>
        
    </div>
  )
}

export default Student
