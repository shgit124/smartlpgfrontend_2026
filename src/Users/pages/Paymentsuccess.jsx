// import React, { useEffect } from 'react'

// import { useSearchParams, useNavigate } from 'react-router-dom'
// import { updateBookingStatusApi } from '../../services/allApi'

// function Paymentsuccess() {

//   const [searchParams] = useSearchParams()
//   const navigate = useNavigate()

//   const bookingId = searchParams.get("bookingId")

//   console.log("bookingId:", bookingId)

//   useEffect(() => {

//     if (bookingId) {
//       updateStatus()
//     }

//   }, [bookingId])

//   const updateStatus = async () => {

//     try {

//       const response = await updateBookingStatusApi({
//         bookingId: item._id,
//         paymentStatus: "Paid"
//       })

//       console.log(response)

//       if (response.status === 200) {
//         navigate('/Userprofile')
//       }

//     } catch (err) {
//       console.log(err)
//     }

//   }

//   return (
//     <div className='flex justify-center items-center h-screen'>
//       <h1 className='text-3xl text-green-600 font-bold'>
//         Payment Successful
//       </h1>
//     </div>
//   )
// }

// export default Paymentsuccess

// import { useEffect } from "react";
// import { useSearchParams } from "react-router-dom";

// const Paymentsuccess = () => {
//   const [searchParams] = useSearchParams();

//   const bookingId = searchParams.get("bookingId"); // 👈 important

//   const updateStatus = async (bookingId) => {
//     if (!bookingId) return;

//     try {
//         const response = await updateBookingStatusApi(bookingId);

//     console.log("Updated:", response.data);

//       console.log("Updated:", response.data);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   useEffect(() => {
//     if (bookingId) {
//       updateStatus(bookingId); // ✅ correct call
//     }
//   }, [bookingId]);

//   return <div>Payment Success</div>;
// };

// export default Paymentsuccess;

import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { updateBookingStatusApi } from "../../services/allApi";

const Paymentsuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const bookingId = searchParams.get("bookingId");

  const updateStatus = async () => {
    try {
      console.log("Booking ID:", bookingId);

      const response = await updateBookingStatusApi(bookingId);

      console.log("FULL RESPONSE:", response);
      console.log("DATA:", response?.data);

      setTimeout(() => {
        navigate("/Userprofile");
      }, 2000);

    } catch (err) {
      console.log("UPDATE ERROR:", err);
    }
  };

  useEffect(() => {
    if (bookingId) {
      updateStatus();
    } else {
      console.log("No bookingId found in URL");
    }
  }, [bookingId]);

  return (
    <div className="text-center mt-10">
      <h1 className="text-2xl font-bold text-green-600">
        Payment Successful ✅
      </h1>
      <p>Redirecting to booking history...</p>
    </div>
  );
};

export default Paymentsuccess;