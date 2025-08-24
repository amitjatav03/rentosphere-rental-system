import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Cursor from './components/Cursor'

const App = () => {
  return (
    <div className='font-[golos]'>
      {/* <Cursor /> */}
      <Routes>
        <Route path='/' element={<Home/>} />
      </Routes>
    </div>
  )
}

export default App