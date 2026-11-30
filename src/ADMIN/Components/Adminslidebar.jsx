import React,{useState} from 'react'
import { FaHome } from "react-icons/fa";
import { SiBookingdotcom } from "react-icons/si";
import { FaUsers } from "react-icons/fa6";
import { CiSettings } from "react-icons/ci";
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom'

import { GiHamburgerMenu } from "react-icons/gi";




function Adminslidebar() {


    const [collapse,setCollapse]=useState(false)
    const location = useLocation()

  
   


  return (
    <div className='bg-blue-300 min-h-full flex flex-col items-center justify-center py-5'>
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOH2aZnIHWjMQj2lQUOWIL2f4Hljgab0ecZQ&s" alt="" 
      className='w-[60%] h-[60%]'/>
      <h1 className='my-3 text-black font-semibold flex items-center gap-3'>
        Admin
      <button onClick={()=>{setCollapse(!collapse)}}>
        <GiHamburgerMenu />
      </button>
      </h1>
   {
    !collapse && 
     <div>
      <div className='flex items-center gap-2'>
     <input type="radio" name="sidebar" id="" />{''}
     <Link to={'/Admin-dashboard' }>
       <label htmlFor="" className='text-black  flex gap-2 items-center' checked={location.pathname==='/Admin-dashboard'}readOnly>
      <FaHome />
       Home
     </label>
     </Link>
   
      </div>

      <div className='flex items-center gap-2'>
     <input type="radio" name="sidebar" id="" />{''}
     <Link to={'/Admin-Bookinglist'}>
     <label htmlFor="" className='text-black  flex gap-2 items-center' checked={location.pathname==='/Admin-Bookinglist'}readOnly>
     <SiBookingdotcom />

       BookingList
     </label>
     </Link>
      </div>

      <div className='flex items-center gap-2'>
     <input type="radio" name="sidebar" id="" />{''}
     <Link to={'/Admin-userlist' }>
      <label htmlFor="" className='text-black  flex gap-2 items-center' checked={location.pathname==='/Admin-userlist'}readOnly>
    <FaUsers />

       AllUsers
     </label>
    
     </Link>
    
      </div>

         <div className='flex items-center gap-2'>
     <input type="radio" name="sidebar" id="" />{''}
     <Link to={'/Admin-servicelist' }>
      <label htmlFor="" className='text-black  flex gap-2 items-center' checked={location.pathname==='/Admin-userlist'}readOnly>
    <FaUsers />

       AllComplints
     </label>
    
     </Link>
    
      </div>

      <div className='flex items-center gap-2'>
     <input type="radio" name="sidebar" id="" />{''}
     <Link to={'/Admin-settings'}>
       <label htmlFor="" className='text-black  flex gap-2 items-center' checked={location.pathname==='/Admin-settings'}readOnly>
      <CiSettings />

      Settings
     </label>
     </Link>
    
      </div>
      </div>

   }
     
   

    </div>
  )
}

export default Adminslidebar