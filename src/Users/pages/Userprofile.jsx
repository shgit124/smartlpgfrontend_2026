import React from 'react'
import Header from '../Componets/Header'
import { FaUser } from "react-icons/fa6";
import { FaBook } from "react-icons/fa";
import { GrUserWorker } from "react-icons/gr";
import Footer from '../Componets/Footer';
import { Link } from 'react-router-dom';

function Userprofile() {
  return (
    <>
    <Header/>
    <div className='min-h-[60vh] md:grid sm:grid-cols-1  bg-white flex flex-cols '>
    <div className='col-span-1'> 

    </div>
    
      <div className='col-span-3 flex sm:flex-cols sm:items-center grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 '>
       <div className="p-3 w-full max-w-[16rem] shadow-xl text-center ">
       <Link to={'/vieweorder/:id/view'} > <img 
        src="https://www.hitch.zone/public/outerassets/assets/img/Images/LPG.jpeg" 
        alt="no img"
        className="h-[300px] w-full object-cover cursor-pointer hover:scale-125 transition  "
      /></Link>
      <h2 className="text-lg mt-2 text-blue-600">Cylnder Booking</h2>
      <p>Lorem ipsum....</p>
      {/* <h4 className="text-lg text-blue-600">$40</h4> */}
    </div>  

      <div className="p-3 w-full max-w-[16rem] shadow-xl text-center">
       <Link to={'/viewservices/:id/view'}> <img 
        src="https://play-lh.googleusercontent.com/q8qpWH3UkdrgFwzVckuOz3vgX2I8br9NtObtMFeFZXZK63SDrFhiKmRsr-WbeUT88A=w600-h300-pc0xffffff-pd" 
        alt="no img"
        className="h-[300px] w-full object-cover cursor-pointer hover:scale-125 transition "
      /></Link>
      <h2 className="text-lg mt-2 text-blue-600">Service Booking</h2>
      <p>Lorem ipsum....</p>
      {/* <h4 className="text-lg text-blue-600">$40</h4> */}
    </div>  

       <div className="p-3 w-full max-w-[16rem] shadow-xl text-center">
       <Link to={'/books/2/view'}> <img 
        src="https://5.imimg.com/data5/SELLER/Default/2025/4/500706184/KG/SE/TJ/188011076/online-delivery-tracking-services.jpg" 
        alt="no img"
        className="h-[300px] w-full object-cover cursor-pointer hover:scale-125 transition "
      /></Link>
      <h2 className="text-lg mt-2 text-blue-600">Delivery tracking</h2>
      <p>Lorem ipsum....</p>
      {/* <h4 className="text-lg text-blue-600">$40</h4> */}
    </div> 
      
        <div className="p-3 w-full max-w-[16rem]  shadow-xl text-center">
       <Link to={'/books/2/view'}> <img 
        src="https://i.pinimg.com/736x/f8/69/f0/f869f0b2dd2ab59a33d10c8f97856251.jpg" 
        alt="no img"
        className="h-[300px] w-full object-cover cursor-pointer hover:scale-125 transition "
      /></Link>
      <h2 className="text-lg mt-2 text-blue-600">get our update</h2>
   
      {/* <h4 className="text-lg text-blue-600">$40</h4> */}
    </div> 

     <div className="p-3 w-full max-w-[16rem]  shadow-xl text-center">
       <Link to={'/Booking-history/:id/view'}> <img 
        src="https://akm-img-a-in.tosshub.com/indiatoday/images/story/202603/ncg-144600235-16x9_0.png?VersionId=Vg.Vs.O3XNkPUZ56ncYzxSi3g3jZwKBz&size=690:388" 
        alt="no img"
        className="h-[300px] w-full object-cover cursor-pointer hover:scale-125 transition "
      /></Link>
      <h2 className="text-lg mt-2 text-blue-600">View booking history</h2>
   
      {/* <h4 className="text-lg text-blue-600">$40</h4> */}
    </div>

     <div className="p-3 w-full max-w-[16rem]  shadow-xl text-center">
       <Link to={'/books/2/view'}> <img 
        src="https://i.cdn.newsbytesapp.com/images/l24820250415194002.jpeg" 
        alt="no img"
        className="h-[300px] w-full object-cover cursor-pointer hover:scale-125 transition "
      /></Link>
      <h2 className="text-lg mt-2 text-blue-600">get your nexbooking date</h2>
   
      {/* <h4 className="text-lg text-blue-600">$40</h4> */}
    </div>
      

      <div className='md:grid grid-cols-2'>
        <div>
   
        </div>
        </div>

         

    </div>
    </div>


  <Footer/>
    

  
        {/* <section className='my-3 px-5 md:px-40'>
  <h1 className='text-center text-2xl'>new connections</h1>
  <h1 className='text-center text-4xl'>Explore our smart lpg</h1>

  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">

    <div className='p-2 shadow-xl text-center'>
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRf29Vwo3WmT0SFNvaV8ekxqe0er977vhSLg&s" 
        className="w-full h-[180px] object-cover"
      />
      <h2>3 kg lpg</h2>
    </div>

    <div className='p-2 shadow-xl text-center'>
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd855l4Ns4kTBIZEYxLQBNBf4P-S8RdLuTxg&s" 
        className="w-full h-[180px] object-cover"
      />
      <h2>9 kg </h2>
    </div>

    <div className='p-2 shadow-xl text-center'>
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpnYE48_mCU71CYoDfY6XsA6JwUr-zyR66Qw&s" 
        className="w-full h-[180px] object-cover"
      />
      <h2>15 kg </h2>
    </div>

    <div className='p-2 shadow-xl text-center'>
      <img 
        src="https://www.dalycylinder.com/Content/upload/2020269295/202003262347498241773.jpg" 
        className="w-full h-[180px] object-cover"
      />
      <h2>25 kg </h2>
    </div>

  </div>
</section>
     */}
    </>
    
  )
}

export default Userprofile