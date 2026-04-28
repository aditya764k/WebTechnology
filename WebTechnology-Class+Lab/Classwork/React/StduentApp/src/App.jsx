import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Student from './Student'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const name = "aditya"
  const age = 22

  return (
    <>
      <h1>{name} </h1>
      <h2>{age} years old</h2>
      <Student />
    </>
  )
}

export default App
