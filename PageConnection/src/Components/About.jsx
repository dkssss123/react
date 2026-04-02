import React from 'react'
import { useNavigate } from 'react-router-dom'

function About() {
    const navigate = useNavigate()
  return (
    <>
    <h2> About</h2>
    <button onClick={()=>navigate("/Contact")}>
        go to Contact
        </button>
        </>
  )
}

export default About

