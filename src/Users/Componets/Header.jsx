import React, { useState,useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaUser } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

function Header() {
  const [open, setOpen] = useState(false)
  const [username,setUsername] = useState("")
  const [dropdownStatus,setDropDownStatus]=useState(false)
  const navigate=useNavigate()


  useEffect(()=>{
    if(sessionStorage.getItem('uname')){
      setUsername(sessionStorage.getItem('uname'))
    }
    else{
      setUsername("")
    }
  },[])

  const signout=()=>{
    sessionStorage.clear()
    navigate('/')
  }

  return (
    <nav className="navbar-glass sticky top-0 z-50 w-full py-4">
      <div className="container mx-auto px-4 flex items-center justify-between">

        {/* Logo */}
        <div className='flex justify-center items-center'>
       <Link className="navbar-brand text-gradient" to="/">
         {/* easyGas   */}
         smartLpg

        </Link>
        </div>
     

        {/* Desktop Menu */}
        <div className='w-full flex justify-center'>
       <div className="hidden md:flex gap-4  items-center  ">
          <Link to='/' className="nav-link">Home</Link>
          <Link to='/Register' className="nav-link">Register</Link>
          <Link to='/contact' className="nav-link">Contact</Link>
          <Link to='/Enquiry' className="nav-link">Enquiry</Link>
        </div>

        </div>

         {/* login button */}
  {
    username ?
    <div className='flex relative'>
   <button className='px-2 py-2 border-3 rounded-lg flex justify-center items-center' onClick={()=>{setDropDownStatus(!dropdownStatus)}}>
       <FaUser/>
    {username}
   </button>

   {
    dropdownStatus &&
    <ul className=' border  absolute right-0 z-10 rounded-md  -bottom-16 '>
    <li className='border-b px-2 py-1 '><Link to={'/userprofile'}>Profile</Link></li>
    <li><button className='text-red-600 px-2 py-1 cursor-pointer' onClick={signout}>signout</button></li>
   </ul>
   }

   
    </div>
    
    :
    <>
     <Link to={'/'}>
      <button className=' flex items-center border border-black px-2 py-2 hover:bg-black cursor-pointer'>
        <FaUser/>
        Login
      </button>
      </Link>
    </>
  }

       

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl text-white"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col gap-4 px-4 pb-4">
          <Link to='/' onClick={() => setOpen(false)} className="nav-link">Home</Link>
          <Link to='/Register' onClick={() => setOpen(false)} className="nav-link">Register</Link>
          <Link to='/contact' onClick={() => setOpen(false)} className="nav-link">Contact</Link>
          <Link to='/Enquiry' onClick={() => setOpen(false)} className="nav-link">Enquiry</Link>
        </div>
      )}
    </nav>
  )
}

export default Header