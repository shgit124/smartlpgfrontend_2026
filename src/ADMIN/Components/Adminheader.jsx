import React from 'react'
import { CiPower } from "react-icons/ci";

function Adminheader() {
  return (
    <>
    <div className='w-full p-5 flex justify-between bg-white '>
    <div className='flex items-center gap-5'>
    <img src="/image.jpg" alt="" className='w-[70px]' />
    <span className='text-black'>SMART LPG</span>
    </div>

    {/*button */}
      <div>
        <button className='flex items-center gap-2 border shadow rounded-lg p-3 bg-gray-400 hover:bg-red-500 hover:text-black-700'>
             <CiPower className='font-semibold text-lg'  />
             Logout
        </button>
    </div>  
     </div>
      <div className='bg-black text-white p-3'>
        <marquee behavior="" direction="right">
    “Hello, Admin! Your dashboard is live and ready. Let’s make things happen.”
        </marquee>

    </div>
    </>
    
  )
}

export default Adminheader