import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

export default function Home() {
    const navigate = useNavigate()
  return (
    <>
    <h2> Home page </h2>
    <button onClick={()=>navigate("/about")}>
        go to about
        </button>
        </>
  )
}
