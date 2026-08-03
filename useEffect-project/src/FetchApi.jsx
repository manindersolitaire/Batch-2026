import React, { useEffect, useState } from 'react'

const FetchApi = () => {
    const[users, setUsers] = useState([])

    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(json => setUsers(json))
    })

  return (
    <div>
      {users.map(u => (
        <p>UID : {u.id} | NAME : {u.name}</p>
      ))}

      {/* Expense Tracker
          Movie Explorer
      */}
    </div>
  )
}

export default FetchApi
