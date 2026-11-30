




import React, { useEffect, useState } from 'react'
import Header from '../Componets/Header'
import Footer from '../Componets/Footer'
import { userBookingListApi } from '../../services/allApi'
import { loadStripe } from "@stripe/stripe-js";
import { purchaseLpgApi } from '../../services/allApi';
import { updateBookingStatusApi } from '../../services/allApi';
import { toast } from "react-toastify";
function Bookinghistory() {
const [bookingList, setBookingList] = useState([])


//   useEffect(() => {
//     // Replace with your real API
//     fetch('https://jsonplaceholder.typicode.com/posts')
//       .then(res => res.json())
//       .then(data => setBookings(data.slice(0, 6))) // limit demo data
//       .catch(err => console.error(err))
//   }, [])
  const getUserBookingList =async()=>{
    try{
 const response = await userBookingListApi()
       console.log("FULL RESPONSE :", response)
       console.log("DATA :", response.data)
  if(response.status===200){
     console.log(response)
    setBookingList(response.data)
  }
  else{
  console.log(response)
  }
    }
    catch(err){
      console.log(err)
    }
 

}
  // Call API when component loads
  useEffect(() => {
    getUserBookingList()
  }, [])

  // cash payment
  const handleCashPayment = async (bookingId) => {

  try {

    // call backend API
    // update payment status as COD

    alert("Cash payment selected")

  } catch (err) {
    console.log(err)
  }

}

// on nline payment RAZPO function section
// const handleOnlinePayment = async (item) => {

//   const options = {

//     key: "Test key",

//     amount: item.totalPrice * 100,

//     currency: "INR",

//     name: "Booking Payment",

//     description: "Booking Transaction",

//     handler: async function (response) {

//       console.log(response)

//       alert("Payment Successful")

//       // update database payment status

//     },

//     prefill: {
//       name: item.username,
//       email: item.usermail,
//       contact: item.phone
//     },

//     theme: {
//       color: "#16a34a"
//     }
//   }

//   const rzp = new window.Razorpay(options)

//   rzp.open()
// }

// ON LINE PAYMENT USED BY STRIPE

// const handleOnlinePayment = async(item)=>{
// const stripe = await loadStripe("pk_test_51TPclXAj58QU5HhKVcK3TZ1EqZdaUMoRCv67Qa9ifsGIZzSboZO8mlZPZJwD1NasJvYnTFjusQWIaqlnNCiJdwMo002iPnMCLH")
// const reqBody = { bookingId: item._id, cylinderId: item.cylinderId, quantity: item.quantity, totalPrice: item.totalPrice, phone: item.phone, address: item.address, payment: item.payment, usermail: item.usermail,BookingStatus:item.status }
// console.log(reqBody)
// const response = await purchaseLpgApi(reqBody)

// if (response.status === 200) {

//   if (response.data.checkoutPaymentUrl) {
//     window.location.href = response.data.checkoutPaymentUrl
//   } else {
//     toast.warning("payment gateway error")
//   }

// } else {
//   toast.error("something went wrong")
// }

// }

const handleOnlinePayment = async (item) => {
  try {
    const reqBody = {
      bookingId: item._id,
      cylinderId: item.cylinderId,
      quantity: item.quantity,
      totalPrice: item.totalPrice,
      phone: item.phone,
      address: item.address,
      usermail: item.usermail,
      BookingStatus: item.status
    }

    const response = await purchaseLpgApi(reqBody)

    if (response.status === 200) {
      window.location.href = response.data.checkoutPaymentUrl
    } else {
      toast.error("Something went wrong")
    }
  } catch (err) {
    console.log(err)
    toast.error("Payment failed")
  }
}

  return (
    <>
      <Header />

        <div className="min-h-[60vh] p-4">
        <h1 className="text-xl font-bold mb-4 text-center">Booking History</h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
       

       {
        bookingList.length >0?
        <>
        {
         bookingList.map(item=>(
              
               <div  className="border p-4 rounded shadow ">
               <h2 className="font-semibold text-center ">Booking summary #</h2>
               <p className="text-white-600 mt-2">phoneNO:{item?.phone}</p>
               {/* <p className="text-white-600 mt-2">username:{item?.username}</p> */}
               <p className="text-white-600 mt-2">usermail:{item?.usermail}</p>
               <p className="text-white-600 mt-2">address:{item?.address}</p>
               <p className="text-white-600 mt-2">booking quantity:{item?.quantity}</p>
               <p className="text-white-600 mt-2">Booking status:{item?.status}</p>
              
               <p className="text-white-600 mt-2">payment status:{item?.paymentStatus  }</p>
               <p className="text-white-600 mt-2">Delivery Date:{item?.date  }</p>
               <p className="text-white-600 mt-2 ">total price:{item?.totalPrice}</p>
              {item.paymentStatus !== "Paid" ?(
  <div className='flex justify-end gap-3'>
    <button
      className='p-3 border-2 hover:bg-green-600 hover:text-white cursor-pointer'
      onClick={() => handleCashPayment(item._id)}
    >
      cash payment
    </button>

    <button
      className='p-3 border-2 hover:bg-green-600 hover:text-white cursor-pointer'
      onClick={() => handleOnlinePayment(item)}
    >
      online payment
    </button>
  </div>
): (
  <div className="text-green-600 font-semibold text-right mt-3 bg-green-100">
    <marquee behavior="" direction="left">
 Payment completed — Your cylinder will be delivered soon 🚚
    </marquee>
   
  </div>
)}

          
            </div>
         ))
        }
               
        </>
        :
        <>
        <h2 className='text-center text-red-700'>No booking yet</h2>
        </>
       }
               
            
              {/* <div  className="border p-4 rounded shadow">
              <h2 className="font-semibold text-center">Booking summary #</h2>
              <p className="text-gray-600 mt-2">phoneNO</p>
               <p className="text-gray-600 mt-2">username</p>
               <p className="text-gray-600 mt-2">address</p>
               <p className="text-gray-600 mt-2">booking quantity</p>
               <p className="text-gray-600 mt-2">Booking status</p>
                <p className="text-gray-600 mt-2">total price:</p>
                <div className=' flex justify-end'>
              <button className='p-3  border-2  hover:bg-green-600 hover:text-white cursor-pointer'>
             Pay & Confirm
             </button>
                </div>
          
            </div> */}
            
              {/* <div  className="border p-4 rounded shadow">
              <h2 className="font-semibold text-center">Booking summary #</h2>
              <p className="text-gray-600 mt-2">phoneNO</p>
               <p className="text-gray-600 mt-2">username</p>
               <p className="text-gray-600 mt-2">address</p>
               <p className="text-gray-600 mt-2">booking quantity</p>
               <p className="text-gray-600 mt-2">Booking status</p>
                <p className="text-gray-600 mt-2">total price:</p>
                <div className=' flex justify-end'>
              <button className='p-3  border-2 hover:bg-green-600 hover:text-white cursor-pointer' >
             Pay & Confirm
             </button>
                </div>
          
            </div> */}
        
        </div>

        {/* {bookings.length === 0 && (
          <p className="text-gray-500">No bookings found</p>
        )} */}
      </div>

      <Footer />
    </>
  )
}

export default Bookinghistory



