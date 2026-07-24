import React from 'react'
import Cards from './components/Cards'
import foodItems from './assets/assets'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <>
    <Navbar/>
    <div className='flex flex-wrap gap-5 justify-center mt-20'>
      {/* <h1 className='text-white bg-blue-500 font-semibold text-center text-9xl'>Hello World</h1> */}
      {foodItems.map(item => {
         return <Cards item = {item}/>
      })}
      
    </div>
    </>
  )
}

export default App
