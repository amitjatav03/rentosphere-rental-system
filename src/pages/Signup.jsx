import React from 'react'
import Auth from '../components/authpage/Auth'
import { Link } from 'react-router-dom'

const signupPage = {
  title: "Create your space",
  desc: "Join the marketplace to rent or lend with a streamlined experience.",
  img: "https://plus.unsplash.com/premium_photo-1687402901376-d282b1ad0162?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  btmline: "We respect our privacy. Your data stay yours.",
  links: ["Guide", "Support", "Terms"]
}

const Signup = () => {
  return (
    <Auth data={signupPage}>
        <div className='flex flex-col gap-4'>
            <div>
                <h1 className='text-2xl font-semibold'>Create Your Account</h1>
                <p className='text-slate-500'>Fill in the details below to get started.</p>
            </div>
            <form className='flex flex-col gap-4'>
                <div className='grid grid-cols-2 gap-3'>
                    <div className='flex flex-col gap-1'>
                        <label htmlFor="fullname" className='text-slate-900 text-sm font-medium'>Full Name</label>
                        <input type="text" id='fullname' placeholder='John Doe' className='w-full text-sm bg-white border-1 border-zinc-400 px-4 py-2 rounded-md' />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <label htmlFor="username" className='text-slate-900 text-sm font-medium'>Username</label>
                        <input type="text" id='username' placeholder='johndoe' className='w-full text-sm bg-white border-1 border-zinc-400 px-4 py-2 rounded-md' />
                    </div>
                </div>
                <div className='grid grid-cols-2 gap-3'>
                    <div className='flex flex-col gap-1'>
                        <label htmlFor="email" className='text-slate-900 text-sm font-medium'>Email</label>
                        <input type="email" id='email' placeholder='johndoe@gmail.com' className='w-full text-sm bg-white border-1 border-zinc-400 px-4 py-2 rounded-md' />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <label htmlFor="phone" className='text-slate-900 text-sm font-medium'>Phone Number</label>
                        <input type="phone" id='phone' placeholder='9876 XXX XXX' className='w-full text-sm bg-white border-1 border-zinc-400 px-4 py-2 rounded-md' />
                    </div>
                </div>
                <div className='grid grid-cols-2 gap-3'>
                    <div className='flex flex-col gap-1'>
                        <label htmlFor="password" className='text-slate-900 text-sm font-medium'>Password</label>
                        <input type="password" id='password' placeholder='********' className='w-full text-sm bg-white border-1 border-zinc-400 px-4 py-2 rounded-md' />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <label htmlFor="confirmpassword" className='text-slate-90 text-sm font-medium'>Confirm Password</label>
                        <input type="confirmpassword" id='confirmpassword' placeholder='********' className='w-full text-sm bg-white border-1 border-zinc-400 px-4 py-2 rounded-md' />
                    </div>

                </div>
                <div>
                    <label className="block mb-1 text-slate-900 text-sm font-medium">Register as</label>
                    <div className='flex'>
                        <div className='flex items-center'>
                            <input type="radio" id="renter" name="role" value="renter" />
                            <label htmlFor="renter" className="ml-1 mr-4 text-sm">Renter</label>
                        </div>
                        <div className='flex items-center'>
                            <input type="radio" id="lender" name="role" value="lender" />
                            <label htmlFor="lender" className="ml-1 text-sm">Lender</label>
                        </div>
                    </div>
                </div>
                <div className='flex justify-between'>
                    <button className='text-white text-sm bg-slate-700 px-4 py-2 rounded-md cursor-pointer'>
                        Register
                    </button>
                </div>
                
            </form>
        </div>
        <div className='text-sm text-center'>
            Don't have an account? <Link to={'/login'} className='text-zinc-800 underline'>Login here</Link>
        </div>
    </Auth>
  )
}

export default Signup