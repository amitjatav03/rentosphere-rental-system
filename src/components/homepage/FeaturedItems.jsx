import React from 'react'

const itemsData = [
    {
        img: "https://images.unsplash.com/photo-1517282079187-899edd773b0d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        name: "Professional Camera", 
        price: "$20/day"
    },
    {
        img: "https://images.unsplash.com/photo-1673121414328-52eff37bc6d0?q=80&w=1196&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        name: "Mountain Bike", 
        price: "$15/day"
    },
    {
        img: "https://images.unsplash.com/photo-1645651964715-d200ce0939cc?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        name: "Cordless Power Drill", 
        price: "$10/day"
    },
    {
        img: "https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        name: "Camping Tent", 
        price: "$25/day"
    },
]

const FeaturedItems = () => {
  return (
    <div className='w-[90vw] mx-auto px-5 py-10'>
        <h1 className='text-4xl font-bold font-[gilroy-bold] my-10'>Featured Items</h1>
        <div className='grid grid-cols-4 gap-7'>
            {
                itemsData.map(item => (
                    <div className='flex flex-col gap-2'>
                        <img className='rounded-2xl' src={item.img} alt="" />
                        <div>
                            <h2 className='text-zinc-800'>{item.name}</h2>
                            <p className='text-sm text-slate-600'>{item.price}</p>
                        </div>
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default FeaturedItems