import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";




function Footer() {
  return (
    <>
     <div className='md:grid grid-cols-3 md:gap-9 bg-blue-950 text-white p-10'>
              <div>
              <h2 className='font-bold text-2xl'>About US</h2>
              <p className='text-justify'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quaerat officia voluptates quae, 
                quis pariatur nesciunt, nisi ipsum iste eius enim ad eligendi, 
                facere explicabo non doloremque molestiae dolorum incidunt odit?</p>
             </div>
  
              <div className=''>
              <h2 className='font-bold'>Latest news</h2>
              <p className='text-justify font-bold'>
                    stay with us for latest news
                </p>
                <div className=' flex '>
                    <input type="text" placeholder='email' className='bg-white placeholder-gray-500' />
                     <button className="bg-yellow-400 py-3 px-2 ">
              <FaArrowRight />
            </button>
                </div>
              </div>
              <div className='font-bold text-1xl'>
                LET FOLLOW US
                <h2 className='my-5'>social media</h2>
                <div className='flex gap-3'>
                <FaFacebook style={{fontSize:"25px"}}/>
                <FaInstagram style={{fontSize:"25px"}}/>
                <CiTwitter style={{fontSize:"25px"}}/>
                </div>
               </div>
              </div>
              <div className="bg-black p-2 text-center text-white text-md">
        Copyright &copy; 2026 Allrights Reserved | This website is made by{" "}<FaHeart className="inline text-yellow-300" /> SHIJIN
      </div>
    </>
   
  )
}

export default Footer