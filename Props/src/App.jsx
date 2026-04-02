import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './Component/Card'

function App() {
  const [count, setCount] = useState(0)
 

  return (
    <>
    <h1 className='bg-green-400 text-black text-center pd-5 rounded-xl'>tailwind</h1>
    <Card username="chai aur code" btnText= "click here"/>    
    <Card username="dharmendra" btnText= "visit here"/>  

  );


  </>
  )
}

export default App
