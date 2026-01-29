import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Players from './components/Players.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div id="root">
      <h1>Carreira Futebol — Frontend</h1>
      <Players />
    </div>
  )
}

export default App
