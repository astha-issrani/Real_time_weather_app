import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import WeatherInfo from './WeatherInfo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <WeatherInfo />
    </div>
  )
}

export default App
