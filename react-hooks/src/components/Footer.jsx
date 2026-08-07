import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Footer = () => {

    const {phone, name} = useContext(AppContext)
  return (
    <div>
      <h2>Footer</h2>
      <h2>Name : {name}</h2>
      <h4>Phone : {phone} </h4>
    </div>
  )
}

export default Footer
