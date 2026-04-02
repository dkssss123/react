import  { React,useState,useEffect } from 'react'
import { data } from 'react-router-dom'


function Github() {
    const [data, setData]= useState([])
    useEffect(() => {
    
      fetch('https://api.github.com/users/shivamtopg')
      .then(Response => Response.json())
      .then(data =>{
        console.log(data)
        setData(data)
      })
    }, [])
    
  return (
    <div className='text-center bg-gray-500 m-4 text-white p-4 text-3xl'>Github followers: {data.followers}</div>
  )
}

export default Github