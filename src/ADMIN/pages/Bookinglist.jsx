// import React, { useEffect, useState } from 'react'
// import Adminheader from '../Components/Adminheader'
// import Adminslidebar from '../Components/Adminslidebar'
// import Footer from '../../Users/Componets/Footer'
// import Header from '../../Users/Componets/Header'
// import { FaLocationDot } from "react-icons/fa6";
// import { GrShare } from "react-icons/gr";
// import { alluserslpgBookingListApi } from '../../services/allApi'
// function Bookinglist() {
 
//   const [bookingList,setBookingList]=useState([])

//   useEffect(() => {
//     getAllBookingList()
//   }, [])

//   const getAllBookingList = async()=>{
//     try{
//         const response = await alluserslpgBookingListApi()
        
//          if(response.data=200){
//            console.log(response)
//             setBookingList(response.data)
//          }

//     }catch(err){
//     alert("something went wrong")
//     }
//   }
//   return (
//     <>
// <Adminheader/>
//     <div>


//              <div className='min-h-[60vh] md:grid grid-cols-4'>
//              <div className='col-span-1'>
//              <Adminslidebar/>
//              </div>
//              <div className='col-span-3'>
//             <h1 className='text-center text-4xl'>Bookinglist</h1> 
//             <div>

//             </div>
//             <div className='border border-1 border-rounded'>
//             <div className='px-10 justify-between mt-5 '>
//             <div>
//                 <input type="text"  className='py-2 boarder bg-white text-black' placeholder='search by date'/>
//                 <button className='p-2 bg-blue-600 hover:bg-red-500'>
//                   search
//                 </button>
//                 <div className='flex justify-end'>
//                 <select className="border rounded-lg px-3 py-2 w-full md:w-1/4 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-black ">
//                 <option>All Status</option>
//                 <option>Confirmed</option>
//                 <option>Pending</option>
//                 <option>Cancelled</option>
//               </select>
//                 </div>
//                 {/* <div className='my-5'>
//                 <div className='boarder-2 boarder-gray-500 shadow-lg py-3 px-2 md:grid grid-cols-7 '>
//                   <div className='col-span-6'>
//                     <h1 className='text-lg mb-2'>Customers booking</h1>
//                     <hr/>
//                 <p className='mt-5 flex gap-2 items-center'><FaLocationDot className='text-blue-800' />Location </p>
//                 <p className='mt-5'>phone-number:</p>
//                 <p className='mt-5'>register-number:</p>
//                 <p className='mt-5'>Quantity:</p>
//                 <p className='mt-5'>cylnder type:</p>
//                 <p className='mt-5'>Description:</p>


//                   </div>
//                      <div className='px-4 col-span-1 flex justify-end md:flex-none  md:justify-start '>
//                 <button
             
//                   className='bg-blue-800 p-4 text-white  md:float-start   rounded-sm  flex  md:items-center gap-1 h-[50px] '>
//                   conformed <GrShare />
//                 </button>
//               </div>

//                 </div>
//                 </div> */}
//                  <div className="overflow-x-auto">
//                  <table className="w-full border-collapse text-sm">
//                 <thead>
//                    <tr className="bg-gray-800 text-gray-400">
//                      <th className="p-3 text-left">#</th>
//                      <th className="p-3 text-left">User</th>
//                     <th className="p-3 text-left">registerNO</th>

//                      <th className="p-3 text-left">Date</th>
//                      <th className="p-3 text-left">Status</th>
//                      <th className="p-3 text-left">Action</th>
//                    </tr>
//                  </thead>

//                  <tbody>
//                   {
//                     bookingList.length > 0?
//                     <>
//                     {
//                       bookingList.map((item,index)=>(
//                     <tr className="border-b border-gray-800 hover:bg-gray-800/60 transition">
//                     <td className="p-3">{index + 1}</td>
//                     <td className="p-3">{item.name}</td>
//                      <td className="p-3">{item.registernu}</td>
//                      <td className="p-3">{item.date}</td>
//                      <td className="p-3">
//                       <span className="bg-yellow-900 text-yellow-400 px-2 py-1 rounded-full text-xs">
//                          Pending
//                        </span>
//                      </td>
//                    <td className="p-3">
//                         <button className="text-blue-400 hover:underline mr-2">View</button>
//                        <button className="text-red-400 hover:underline">Delete</button>
//                      </td>
//                    </tr>
//                       ))
//                     }
//                     </>
//                     :
//                     <>
//                      <tr>
//                       <td
//                         colSpan="4"
//                         className='text-center text-red-700 p-4'
//                       >
//                         No users found
//                       </td>
//                     </tr>
//                     </>
//                   }
                

                

//             </tbody>
//             </table>
//             </div>
               
//               </div>

//             </div>
//             </div>
           
//              </div>
//              </div>

          
//     </div>
//     <Footer/>
//         </>
//   )
// }

// export default Bookinglist

import React, { useEffect, useState } from 'react'
import Adminheader from '../Components/Adminheader'
import Adminslidebar from '../Components/Adminslidebar'
import Footer from '../../Users/Componets/Footer'
import { alluserslpgBookingListApi } from '../../services/allApi'

function Bookinglist() {

  const [bookingList, setBookingList] = useState([])

  useEffect(() => {
    getAllBookingList()
  }, [])

  const getAllBookingList = async () => {

    try {

      const response = await alluserslpgBookingListApi()

      console.log(response)

   if (response.status === 200) {
  setBookingList(response.data)
}
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <>
      <Adminheader />

      <div className='min-h-[60vh] md:grid grid-cols-4'>

        <div className='col-span-1'>
          <Adminslidebar />
        </div>

        <div className='col-span-3'>

          <h1 className='text-center text-4xl'>
            Booking List
          </h1>
         
<div className=''>
    <input type="text"  className='py-2 form-control boarder bg-white text-black' placeholder='search by date '/>

</div>
               <div className='flex justify-end'>
                <select className="border rounded-lg px-3 py-2 w-full md:w-1/4 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-black ">
                <option>All Status</option>
                <option>Confirmed</option>
                <option>Pending</option>
                <option>Cancelled</option>
              </select>
                </div>

          <div className="overflow-x-auto p-5 mb-3">

            <table className="w-full border-collapse text-sm">

              <thead>
                <tr className="bg-gray-800 text-gray-400">
                  <th className="p-3 text-left">#</th>
                  <th className="p-3 text-left">User</th>
                    <th className="p-3 text-left">pone</th>
                    <th className="p-3 text-left">address</th>

                  <th className="p-3 text-left">Register No</th>
                  <th className="p-3 text-left">quantity</th>

                  <th className="p-3 text-left">Date</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Action</th>
                </tr>
              </thead>

              <tbody>

                {
                  bookingList.length > 0 ?

                    bookingList.map((item, index) => (

                      <tr
                        key={item._id}
                        className="border-b border-gray-800 hover:bg-gray-800/60 transition"
                      >

                        <td className="p-3">
                          {index + 1}
                        </td>

                        <td className="p-3">
                          {item.usermail || "na applicant"} 
                        </td>
                           <td className="p-3">
                          {item.phone || "na applicant"} 
                        </td>

                            <td className="p-3">
                          {item.address || "na applicant"} 
                        </td>

                        <td className="p-3">
                          {item._id}
                        </td>

                          <td className="p-3">
                          {item.quantity}
                        </td>

                        <td className="p-3">
                          {item.
createdAt}
                        </td>

                        <td className="p-3">
                 <span className={`px-2 py-1 rounded-full text-xs ${item.status === "confirmed"? "bg-green-900 text-white-100"
      : "bg-yellow-900 text-yellow-400"
  }`}
>
  {item.status}
</span>
                        </td>

                        <td className="p-3">
                          <button className="text-blue-400 hover:underline mr-2">
                            View
                          </button>

                          <button className="text-red-400 hover:underline">
                            Delete
                          </button>
                        </td>

                      </tr>

                    ))

                    :

                    <tr>
                      <td
                        colSpan="6"
                        className='text-center text-red-700 p-4'
                      >
                        No bookings found
                      </td>
                    </tr>
                }

              </tbody>

            </table>

          </div>

        </div>

      </div>

      <Footer />
    </>
  )
}

export default Bookinglist

