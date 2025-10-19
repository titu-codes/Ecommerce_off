import React from 'react'
import './Navbar.css'
import './index.css'
import Navbar from './Navbar'
import Carousel from './components/Carousel'
import { slides } from './data/CarouselData.json'
import './App.css'
import ShoByColns from './components/ShoByColns'
import Bestseller from './components/Bestseller'
import WatchBuy from './components/WatchBuy'
import NewArvls from './components/NewArvls'

function App() {

  return (
    <>
      <div className='container'>
        <Navbar />

        <div className="App">
          <Carousel data={slides} />
        </div>

        <div className="shopCollection"><ShoByColns /></div>
        <div className="Newarr"><NewArvls /></div>
        <div className="bestsell"><Bestseller /></div>
        <div className="watchBuy"><WatchBuy /></div>


        

      </div>

    </>
  )
}

export default App
