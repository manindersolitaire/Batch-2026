import React from 'react'
import logo from '../assets/logo.webp'
import { Link, useNavigate } from 'react-router-dom'
const Navbar = () => {
    const navigate = useNavigate()
  return (
    <div className='navbar'>
      <img src={logo} alt="" height={"50"} />
      <ul>
        <Link to={'/'}><li>Home</li></Link>
        <Link to={'/products'}><li>Products</li></Link>
        <Link to={'/about'}><li>About</li></Link>
        <Link to={'/contact'}><li>Contact</li></Link>
       
      </ul>
      <button onClick={()=>navigate('/contact')}>Get Started</button>
    </div>
  )
}

export default Navbar
