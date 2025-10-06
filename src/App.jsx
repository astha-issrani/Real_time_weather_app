import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Weatherinfo from './WeatherInfo'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='container' >
      <Weatherinfo></weatherinfo>
    </div>

    </>
  )
}

export default App
