import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Contact = () => {
    const {phone} = useContext(AppContext)
  return (
    <div>
      <h3>Contact</h3>
      <h5>Phone : {phone} </h5>
    </div>
  )
}

export default Contact
