import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Home from './Component/Page/Home'
import NavBar from './Component/NavBar'
import CheckIn from './Component/Page/CheckIn'
import Book from './Component/Page/Book'
import Deals from './Component/Page/Deals'
import Booking from './Component/Page/Booking'
import Login from './Component/Page/Login'
import "./App.css"
import Trips from './Component/Page/Trips'

function App() {
  return (
    <BrowserRouter basename="/Airline-Proj">
      <Routes>
        <Route path='/' Component={Home} />
        <Route path='/book' Component={Book} />
        <Route path='/trips' Component={Trips} />
        <Route path='/checkIn' Component={CheckIn} />
        <Route path='/deals' Component={Deals} />
        <Route path='/booking' Component={Booking} />
        <Route path='/login' Component={Login} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;