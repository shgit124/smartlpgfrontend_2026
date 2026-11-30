import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
  <>
  <div className=' min-h-scrren flex justify-center item-center mt-10  '>
<div className='w-[50%] h-[50%]' >
  <img src="https://cdn.svgator.com/images/2024/04/walking-investigator-animation-in-404-error-page.gif" alt="" 
  className='w-[70%] h-[70%] mx-auto'/>
<p className='text-lg'>oh no</p>
<p className='text-4xl text-dark'>Look like you're lost</p>
<p>the page you are looking for is not avilable</p>
    </div>
</div>
<div className='flex justify-center'>
<Link to={'/'} className='bg-blue-700 p-4 text-white'>back home</Link>

</div>
  </>
  )
}

export default Pnf