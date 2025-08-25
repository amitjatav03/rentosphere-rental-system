import { Datepicker } from 'flowbite-react'
import React from 'react'
import { CiStar } from 'react-icons/ci'
import { FaRegHeart } from 'react-icons/fa'
import { MdEventAvailable } from 'react-icons/md'

const ProductInfo = () => {
  return (
    <div className='w-full h-[85vh]  flex mt-14'>
        <div className="info-left w-1/2 flex flex-col gap-2 border-1 p-2 border-slate-200 rounded-2xl">
            <div className='w-full h-[70%] rounded-2xl overflow-hidden'>
                <img src="https://images.unsplash.com/photo-1495707902641-75cac588d2e9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            </div>
            <div className='w-full grid grid-cols-3 h-[30%] gap-2'>
                <img className='object-cover w-full h-full rounded-2xl' src="https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                <img className='object-cover w-full h-full rounded-2xl' src="https://images.unsplash.com/photo-1460134846237-51c777df6111?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                <img className='object-cover w-full h-full rounded-2xl' src="https://images.unsplash.com/photo-1519458246479-6acae7536988?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
            </div>
        </div>
        <div className="info-right w-1/2 px-10 flex flex-col gap-4 justify-between">
            <div className='flex flex-col gap-4'>
                <h1 className='text-[2.6vw] font-[gilroy] font-semibold text-slate-900'>
                    Canon EOS R6 Mark II Kit
                </h1>
                <p className='text-md text-slate-700'>
                    Pro-grade mirrorless camera kit ideal for events, travel, and studio shoots. Flexible rental with insurance options.
                </p>
                <h2 className='flex gap-2 items-center bg-green-800 w-fit text-lime-200 px-2 py-1 text-xs rounded-md'>
                    <MdEventAvailable />
                    Available
                </h2>
                <div>
                    <span className='text-4xl'>$49</span> <span>per day</span> <span>• $199 per week</span>
                </div>

                <div className='flex gap-4 w-full'>    
                    <div className='w-full flex flex-col gap-1'>
                        <span className='text-slate-900 font-medium'>Start Date</span>
                        <Datepicker className='w-full' color='white' />
                    </div>
                    <div className='w-full flex flex-col gap-1'>
                        <span className='text-slate-900 font-medium'>End Date</span>
                        <Datepicker className='w-full' color='white' />
                    </div>
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="location" className='text-slate-900 font-medium'>Enter your Pickup Location</label>
                    <input type="location" id='location' placeholder='Area/Street/Locality' className='w-full font-medium bg-white border-1 border-zinc-400 px-4 py-2 rounded-md text-[.9rem]' />
                </div>

                <div className='flex gap-4 py-4'>
                    <button className='px-5 py-3 bg-slate-700 font-medium text-white rounded-lg'>
                        Reserve Now
                    </button>
                    <button className='border-2 border-slate-700 rounded-lg font-medium flex gap-2 justify-center items-center px-4 py-2'>
                        <FaRegHeart /> Save
                    </button>

                </div>
            </div>

            <div className='w-full border-1 rounded-lg py-2 px-4 border-slate-300 flex gap-3 items-center'>
                <div className='w-1/5'>
                    <img className='w-18 h-18 rounded-full object-cover object-top' src="https://images.unsplash.com/photo-1495385794356-15371f348c31?q=80&w=670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
                </div>
                <div className='flex w-full justify-between'>
                    <div className='flex text-sm gap-2'>
                        <p className='text-slate-600 font-medium'>Priya Das</p>
                        <span className='text-xs px-2 py-1 rounded-lg bg-slate-300'>Top Lender</span>
                    </div>
                    <div className='text-sm flex gap-1 items-center'>
                        <span className='flex justify-center items-center'><CiStar size={20} /> 4.9</span> • <span>312 rentals</span>
                    </div>
                </div>
            </div>

        </div>
    </div>
  )
}

export default ProductInfo