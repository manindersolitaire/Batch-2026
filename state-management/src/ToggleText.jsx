import React, { useState } from 'react'

const ToggleText = () => {
    const [isVisible, setIsVisible] = useState(false)


  return (
    <div>
        <button onClick={()=> setIsVisible(!isVisible)}>
            {isVisible ? "Hide" : "Show"}
        </button>

        {isVisible && <p>Hello am i visible</p>}
    </div>
  )
}

export default ToggleText
