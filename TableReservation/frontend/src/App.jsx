import { Outlet } from 'react-router'
import './App.css'
import Home from './pages/Home'

function App() {
  

  return (
    <div>
    <Home/>
    <Outlet/>
    </div>
  )
}

export default App
