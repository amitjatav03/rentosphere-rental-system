import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='px-20 py-4 flex justify-between items-center fixed z-10 w-full bg-white top-0'>
        <h2 className='text-xl font-semibold uppercase tracking-widest'>
            RentoSphere
        </h2>
        <div className='flex gap-32 items-center'>
            <div className='text-zinc-700 flex gap-10'>
                <Link to={'/'}>home</Link>
                <Link to={'/product'}>categories</Link>
                <Link>how it works</Link>
                <Link>about</Link>
                <Link>contact</Link>
            </div>
            <div className='flex gap-10 justify-center items-center'> 
                <Link to={'/signup'} className='bg-slate-600 font-semibold text-white px-8 py-4 rounded-full'>sign up</Link>
                <Link to={'/login'} className='font-semibold'>login</Link>
            </div>
        </div>
    </div>
  )
}

export default Navbar