import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

const Contact = () => {
    const navigate= useNavigate()
  return (
    <>
    <h2>Contact</h2>
    <button onClick={()=>navigate("/Connect")}>
        go to Connect
    </button>
    </>
  )
}

export default Contact

