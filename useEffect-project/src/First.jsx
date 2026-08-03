import React, { useEffect, useState } from 'react'

const First = () => {
    const[count, setCount] = useState(0)

    useEffect(()=>{
        console.log("Component re-render!")
    },[])
  return (
    <div>
      <h1>Count : {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  )
}

export default First
