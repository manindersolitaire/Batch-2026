import React, { useRef } from 'react'

const UncontrolledForm = () => {
    const nameRef = useRef()
    const emailRef = useRef()

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Name: ", nameRef.current.value)
        console.log("Email: ", emailRef.current.value)
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder='name' ref={nameRef} />
        <br />
        <input type="email" placeholder='email' ref={emailRef} />
        <br />
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default UncontrolledForm
