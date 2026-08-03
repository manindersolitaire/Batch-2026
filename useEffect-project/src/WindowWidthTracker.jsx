import React, { useEffect, useState } from 'react'

const WindowWidthTracker = () => {
    const[width, setWidth] = useState(window.innerWidth)

    useEffect(()=>{
      const handleResize = () =>{
        setWidth(window.innerWidth)
      }
      window.addEventListener('resize', handleResize)

      return () => {
        window.removeEventListener('resize', handleResize)
        console.log('Window Resize Cleared')
      }
    },[])
  return (
    <div>
      <h4>Window Width : {width}px</h4>
    </div>
  )
}

export default WindowWidthTracker
