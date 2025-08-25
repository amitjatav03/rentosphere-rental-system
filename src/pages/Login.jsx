import React from 'react'
import Auth from '../components/authpage/Auth'
import { Link } from 'react-router-dom'

const loginPage = {
  title: "Welcome Back",
  desc: "Manage rentals and listing with a refined distraction free-workspace.",
  img: "https://plus.unsplash.com/premium_photo-1686167993442-ee5eaab0394f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  btmline: "By continuing, you agree to our Terms and Privacy.",
  links: ["Help Center", "Contact", "Privacy"]
}


const Login = () => {
  return (
    <Auth data={loginPage}>
      <div className='flex flex-col gap-4'>
        <div>
            <h1 className='text-2xl font-semibold'>Login to Your Account</h1>
            <p className='text-slate-500'>Enter your credentials to continue.</p>
        </div>
        <form className='flex flex-col gap-4'>
            <div className='flex flex-col gap-1'>
                <label htmlFor="email" className='text-slate-900 text-sm font-medium'>Email</label>
                <input type="email" id='email' placeholder='abc@example.com' className='w-full text-sm bg-white border-1 border-zinc-400 px-4 py-2 rounded-md' />
            </div>
            <div className='flex flex-col gap-1'>
                <label htmlFor="password" className='text-slate-900 text-sm font-medium'>Password</label>
                <input type="password" id='password' placeholder='********' className='w-full text-sm bg-white border-1 border-zinc-400 px-4 py-2 rounded-md' />
            </div>
            <div>
                <label className="block mb-1 text-sm text-slate-900 font-medium">Sign in as</label>
                <div className='flex'>
                    <div>
                        <input type="radio" id="renter" name="role" value="renter" />
                        <label htmlFor="renter" className="ml-1 mr-4 text-sm">Renter</label>
                    </div>
                    <div>
                        <input type="radio" id="lender" name="role" value="lender" />
                        <label htmlFor="lender" className="ml-1 text-sm">Lender</label>
                    </div>
                </div>
            </div>
            <div className='flex justify-between'>
                <button className='text-white bg-slate-700 text-sm px-4 py-2 rounded-md cursor-pointer'>
                    Login
                </button>
                <Link className='text-sm text-zinc-700 underline'> 
                    Forgot Password?
                </Link>
            </div>
            
        </form>

      </div>
      <div className='text-sm text-center'>
          Don't have an account? <Link to={'/signup'} className='text-zinc-800 underline'>Register here</Link>
      </div>
    </Auth>
  )
}

export default Login