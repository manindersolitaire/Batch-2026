import React, { useState } from 'react'

const UserProfile = () => {
    const[name, setName] = useState("Guest")
    const[age, setAge] = useState(18)


  return (
    <div>
        <h1>Name : {name}</h1>
        <h1>Age : {age}</h1>
        <button onClick={()=>setName("Google Baba")}>Change Name</button>
        <button onClick={()=>setAge(21)}>Change Age</button>
    </div>
  )
}

export default UserProfile
