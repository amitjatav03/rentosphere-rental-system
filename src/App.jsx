import React, { useEffect, useRef } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Cursor from './components/Cursor'
import Signup from './pages/Signup'
import Login from './pages/Login'
import { ReactLenis, useLenis } from 'lenis/react'
import gsap from 'gsap/all'
import Product from './pages/Product'


const App = () => {
  const lenis = useLenis((lenis) => {
    // called every scroll
    console.log(lenis)
  })
  
  

  const lenisRef = useRef()
  
  useEffect(() => {
    function update(time) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }
  
    gsap.ticker.add(update)
  
    return () => gsap.ticker.remove(update)
  }, [])

  return (
    <div className='font-[golos]'>
      {/* <Cursor /> */}
      <ReactLenis root />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/product' element={<Product />} />
      </Routes>
    </div>
  )
}

export default App