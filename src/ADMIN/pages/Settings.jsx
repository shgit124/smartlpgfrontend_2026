import React from 'react'
import Footer from '../../Users/Componets/Footer'
import Adminheader from '../Components/Adminheader'
import Adminslidebar from '../Components/Adminslidebar'
import { FaPen } from "react-icons/fa";


function Settings() {
  return (
    <>
    <Adminheader/>
       <div>
          <div className='min-h-[60vh] md:grid grid-cols-4'>
          <div className='col-span-1'>
             <Adminslidebar/>
          </div>
          <div className='col-span-3'>
            <h1 className='text-center text-2xl'>Admin Settings</h1>
            <div className='grid md:grid-cols-2'>
             <div className='text-justify p-2'>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Error, perferendis facere. Optio, minima modi. Voluptatum voluptatibus ducimus vel, 
                    eveniet vitae placeat id sunt nihil corrupti similique dignissimos sed? Mollitia, veniam?
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Error, perferendis facere. Optio, minima modi. Voluptatum voluptatibus ducimus vel, 
                    eveniet vitae placeat id sunt nihil corrupti similique dignissimos sed? Mollitia, veniam?
                    </p>
                    <p>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nam id placeat quis dolore iusto similique, sed laboriosam ipsam eligendi? Tempore nostrum dolores, quam consectetur enim odit nemo soluta sapiente sed.
                        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tempora neque laudantium natus inventore ullam mollitia placeat molestiae excepturi veritatis ut, illum numquam totam sed similique porro animi ducimus libero omnis?
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Fuga, corporis! Corrupti, vitae ex? Quidem aliquid suscipit voluptatibus ratione temporibus fuga rem atque, excepturi libero dolore et velit vero minus provident.
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad ullam quod at labore velit consectetur asperiores, molestiae neque distinctio quasi exercitationem odit temporibus, quae nesciunt, autem dolorem error nostrum aut.
                    </p>
             </div>
             <div className='p-2'>
              <div className='w-full h-full bg-sky-300 '>
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOH2aZnIHWjMQj2lQUOWIL2f4Hljgab0ecZQ&s" alt="" 
              className='w-[40%] h-[40%] mx-auto'  />
              <label htmlFor="file">
            <input type="file" name="hidden" id="file" />
               <span className='bg-yellow-500 p-3 text-white rounded-sm absolute top-85 right-45'>
               <FaPen />
               </span>
              </label>

            <input type="text"  className=' w-full bg-white text-black border rounded-sm mt-5 my-5 py-2' placeholder='username' />
           <input type="text"  className=' w-full bg-white  text-black  border rounded-sm mt-2 my-5 py-2' placeholder='password' />
           <input type="text"  className=' w-full bg-white  text-black  border rounded-sm mt-2 my-5 py-2' placeholder='conform' />
           <div className='mb-4 grid grid-cols-2 gap-2'>
            <button className='bg-red-500 text-white p-3 hover:bg-white hover:border-red-500 hover:text-red-500'>rest</button>
           <button className='bg-green-500 text-white p-3 hover:bg-white hover:border-green-500 hover:text-green-500'>set</button>
             </div>
           
             

             </div>
             </div>
             </div>
         
          </div>
        </div> 


    </div>
    <Footer/>
    </>
  )
}

export default Settings