import React, { useState } from 'react'

const MultiInput = () => {
   const [formData, setFormData] = useState({
    name : "",
    email : "",
    age : ""
   })

   const handleSubmit = (e) =>{
    e.preventDefault()
    console.log(formData)
}

const handleChange = (e) => {
    const {name, value} = e.target
    setFormData((prev)=>({
        ...prev,
        [name] : value
    }))
}


  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input type="text" value={formData.name} name='name' onChange={handleChange} />
        <br />
        <label htmlFor="email">Email</label>
        <input type="text" value={formData.email} name='email' onChange={handleChange} />
        <br />
        <label htmlFor="email">Age</label>
        <input type="text" value={formData.age} name='age' onChange={handleChange} />
        <br />
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default MultiInput
