// import React from 'react'
// import Header from '../Componets/Header'
// import Footer from '../Componets/Footer'
// import { FaAnglesLeft } from "react-icons/fa6";

// function Vieworders() {
//   const cylinder = [
//   {
//     id: 1,
//     weight: 3,
//     price: 200
//   },
//   {
//     id: 2,
//     weight: 5,
//     price: 500
//   },
//   {
//     id: 3,
//     weight: 9,
//     price: 1000
//   }
// ]
//     const payment = [
//           "Cash",
//           "Card",
//           "Gpay",
//           "scanner"

//     ]   

     
//   return (
//     <>
//  <Header/>
//   {/* <div className='min-h-[80vh] p-5 bg-gray'>
//           <div className='border p-2 md:grid grid-cols-4'>
//           <div className='col-span-1'>
//          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpnYE48_mCU71CYoDfY6XsA6JwUr-zyR66Qw&s" alt="" />

//          </div>
//            <div className="col-span-3">
//           <h1 className="text-center font-bold">
//          book your order
//          </h1>
//          <div >
//           <label htmlFor="">selcet your cynlnder</label>
//           <select name="" id="" className='form-control-full form-control-glass appearance-none bg-black'>
//           {
//             cylnder.map(item=>(
//               <option value={item}>
//                 {item}
//               </option>
//             ))
//           }
//           </select>
//          </div>
//         </div>
//           </div> */}
//            <>
    
//       <div className='min-h-[80vh] p-5 bg-gray'>
//         <div className='border p-4 md:grid grid-cols-4 gap-4'>
          
//           <div className='col-span-1'>
//             <img
//               src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpnYE48_mCU71CYoDfY6XsA6JwUr-zyR66Qw&s"
//               alt="Cylinder"
//               className="w-full rounded"
//             />
//           </div>

//           <div className="col-span-3">
//             <h1 className="text-center font-bold text-xl">
//               Book Your Order
//             </h1>

//             <div className="mt-4 my-5 ">
//               <label className="block mb-2 font-medium">
//                 Select your cylinder
//               </label>

//             <select className="w-50 p-2 rounded text-white border border-white/20">
//   {cylinder.map((item) => (
//     <option key={item.id} value={item.id}>
//       {item.weight}kg - ₹{item.price}
//     </option>
//   ))}
// </select>
//             </div>
//                  <div className="">
//               <div className="grid grid-cols-1 gap-6 md:grid-cols-3 ">
//                 {/* <span className="font-semibold">Publisher : </span>
//                 <span className="font-semibold">Language :</span>
//                 <span className="font-semibold">No.Of Pages :</span> */}
//                 <input type="text" className='form-control py-2' placeholder='selcet your Area' />
//                 <input type="text" className='form-control py-2' placeholder='phone-number' />
//                  <input type="text" className='form-control py-2' placeholder='register-number'/>


//                   <input type="text" className='form-control py-2' placeholder='type your quantity'/>
//                   <input type="text" className='form-control py-2' placeholder='type your Amount'/>
   
//                    <select className="w-50 p-2 rounded bg-white/10 border border-white/20 ">
//                 {payment.map((item, index) => (
//                   <option key={index} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
//               </div>
//               <p className="my-5 text-justify">
              
               
//                </p>
//               <div className="flex justify-end gap-5 p-4 ">
//               <button className="flex gap-1 items-center bg-sky-700 text-white p-3 rounded-lg">
//               <FaAnglesLeft className="text-2xl" />
//                Back
//              </button>
//               <button className="flex gap-1 items-center bg-green-700 text-white p-3 rounded-lg">
//               Buy <span className="text-yellow-400" >&#8377;</span>
//                 </button>

//               </div>
//             </div>

//           </div>
//         </div>
//       </div>
  
//     </>
// <Footer/>
 
//     </> 
   
//   )
// }

// export default Vieworders



// import React, { useState } from "react";
//  import Header from '../Componets/Header'
//  import Footer from '../Componets/Footer'

// function LPGBookingPage() {
//   const lpgTypes = [
//     { id: 1, name: "Domestic 14.2kg", price: 1100 },
//     { id: 2, name: "Commercial 19kg", price: 1600 },
//     { id: 3, name: "Mini 5kg", price: 450 }
//   ];

//   const payments = ["Cash", "Card", "GPay", "UPI QR"];

//   const [booking, setBooking] = useState({
//     cylinderId: "",
//     quantity: 1,
//     phone: "",
//     address: "",
//     payment: ""
//   });

//   const selectedCylinder = lpgTypes.find(
//     (item) => item.id == booking.cylinderId
//   );

//   const totalPrice = selectedCylinder
//     ? selectedCylinder.price * booking.quantity
//     : 0;

//   const handleSubmit = () => {
//     const data = {
//       ...booking,
//       cylinder: selectedCylinder,
//       totalPrice
//     };

//     console.log("FINAL BOOKING:", data);
//     alert("Order placed successfully!");
//   };

//   return (
//     <>
//     <Header/>
//       <div className="  min-h-screen  p-5 bg-blue-300">
//       <div className="max-w-3xl mx-auto bg-black p-5 rounded shadow">

//         <h1 className="text-2xl font-bold text-center mb-5">
//           LPG Cylinder Booking
//         </h1>

//         {/* Cylinder Select */}
//         <label className="font-medium">Select Cylinder</label>
//         <select
//           className="w-full border p-2 mt-1 mb-4"
//           onChange={(e) =>
//             setBooking({ ...booking, cylinderId: e.target.value })
//           }
//         >
//           <option value="">Choose</option>
//           {lpgTypes.map((item) => (
//             <option key={item.id} value={item.id}>
//               {item.name} - ₹{item.price}
//             </option>
//           ))}
//         </select>

//         {/* Quantity */}
//         <label className="font-medium">Quantity</label>
//         <input
//           type="number"
//           min="1"
//           value={booking.quantity}
//           className="w-full border p-2 mt-1 mb-4"
//           onChange={(e) =>
//             setBooking({ ...booking, quantity: e.target.value })
//           }
//         />

//         {/* Phone */}
//         <input
//           type="text"
//           placeholder="Phone Number"
//           className="w-full border p-2 mb-4"
//           onChange={(e) =>
//             setBooking({ ...booking, phone: e.target.value })
//           }
//         />

//         {/* Address */}
//         <input
//           type="text"
//           placeholder="Delivery Address"
//           className="w-full border p-2 mb-4"
//           onChange={(e) =>
//             setBooking({ ...booking, address: e.target.value })
//           }
//         />

//         {/* Payment */}
//         <label className="font-medium">Payment Method</label>
//         <select
//           className="w-full border p-2 mt-1 mb-4"
//           onChange={(e) =>
//             setBooking({ ...booking, payment: e.target.value })
//           }
//         >
//           <option value="">Select Payment</option>
//           {payments.map((p, i) => (
//             <option key={i} value={p}>
//               {p}
//             </option>
//           ))}
//         </select>

//         {/* Total Price */}
//         <div className="text-lg font-bold mb-4">
//           Total Price: ₹{totalPrice}
//         </div>

//         {/* Submit Button */}
//         <button
//           onClick={handleSubmit}
//           className="w-full bg-green-600 text-white p-3 rounded"
//         >
//           Book Now
//         </button>
//       </div>
//     </div>
//     <Footer/>
//     </>
  
//   );
// }

// export default LPGBookingPage;


// import React, { useState } from "react";
// import Header from "../Componets/Header";
// import Footer from "../Componets/Footer";
// import { FaAnglesLeft } from "react-icons/fa6";

// function LPGBookingPage() {
//   const lpgTypes = [
//     { id: 1, name: "Domestic 14.2kg", price: 1100 },
//     { id: 2, name: "Commercial 19kg", price: 1600 },
//     { id: 3, name: "Mini 5kg", price: 450 }
//   ];

//   const payments = ["Cash", "Card", "GPay", "UPI QR"];

//   const [booking, setBooking] = useState({
//     cylinderId: "",
//     quantity: 1,
//     phone: "",
//     address: "",
//     payment: ""
//   });

//   const selectedCylinder = lpgTypes.find(
//     (item) => item.id == booking.cylinderId
//   );

//   const totalPrice = selectedCylinder
//     ? selectedCylinder.price * booking.quantity
//     : 0;

//   const handleSubmit = () => {
//     const data = {
//       ...booking,
//       cylinder: selectedCylinder,
//       totalPrice
//     };

//     console.log("FINAL BOOKING:", data);
//     alert("Order placed successfully!");
//   };

//   return (
//     <>
//       <Header />

//       <div className="min-h-[80vh] p-5 bg-blue-100">
//         <div className="border p-4 md:grid grid-cols-4 gap-6 bg-black rounded">

//           {/* IMAGE SECTION */}
//           <div className="col-span-1">
//             <img
//               src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpnYE48_mCU71CYoDfY6XsA6JwUr-zyR66Qw&s"
//               alt="LPG"
//               className="w-full rounded"
//             />
//           </div>

//           {/* FORM SECTION */}
//           <div className="col-span-3">

//             <h1 className="text-center font-bold text-xl mb-4">
//               LPG Cylinder Booking
//             </h1>

//             {/* Cylinder */}
//             <div className="mb-4">
//               <label className="font-medium">Select Cylinder</label>
//               <select
//                 className="w-full p-2 border rounded mt-1"
//                 onChange={(e) =>
//                   setBooking({ ...booking, cylinderId: e.target.value })
//                 }
//               >
//                 <option value="">Choose Cylinder</option>
//                 {lpgTypes.map((item) => (
//                   <option key={item.id} value={item.id}>
//                     {item.name} - ₹{item.price}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Inputs Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//               <input
//                 type="number"
//                 min="1"
//                 placeholder="Quantity"
//                 className="form-control py-2"
//                 value={booking.quantity}
//                 onChange={(e) =>
//                   setBooking({ ...booking, quantity: e.target.value })
//                 }
//               />

//               <input
//                 type="text"
//                 placeholder="Phone Number"
//                 className="form-control py-2"
//                 onChange={(e) =>
//                   setBooking({ ...booking, phone: e.target.value })
//                 }
//               />

//               <input
//                 type="text"
//                 placeholder="Delivery Address"
//                 className="form-control py-2"
//                 onChange={(e) =>
//                   setBooking({ ...booking, address: e.target.value })
//                 }
//               />

//               <select
//                 className="form-control py-2"
//                 onChange={(e) =>
//                   setBooking({ ...booking, payment: e.target.value })
//                 }
//               >
//                 <option value="">Select Payment</option>
//                 {payments.map((item, i) => (
//                   <option key={i} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* TOTAL */}
//             <div className="my-5 text-lg font-bold">
//               Total Price: ₹{totalPrice}
//             </div>

//             {/* BUTTONS */}
//             <div className="flex justify-end gap-5">

//               <button className="flex items-center gap-1 bg-sky-700 text-white p-3 rounded-lg">
//                 <FaAnglesLeft />
//                 Back
//               </button>

//               <button
//                 onClick={handleSubmit}
//                 className="flex items-center gap-1 bg-green-700 text-white p-3 rounded-lg"
//               >
//                 Book Now <span className="text-yellow-300">₹</span>
//               </button>

//             </div>

//           </div>
//         </div>
//       </div>

//         <div className="min-h-[80vh] p-5 bg-blue-100">
//         <div className="border p-4 md:grid grid-cols-4 gap-6 bg-black rounded">

//           {/* IMAGE SECTION */}
//           <div className="col-span-1">
//             <img
//               src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpnYE48_mCU71CYoDfY6XsA6JwUr-zyR66Qw&s"
//               alt="LPG"
//               className="w-full rounded"
//             />
//           </div>

//           {/* FORM SECTION */}
//           <div className="col-span-3">

//             <h1 className="text-center font-bold text-xl mb-4">
//               LPG Cylinder Booking
//             </h1>

//             {/* Cylinder */}
//             <div className="mb-4">
//               <label className="font-medium">Select Cylinder</label>
//               <select
//                 className="w-full p-2 border rounded mt-1"
//                 onChange={(e) =>
//                   setBooking({ ...booking, cylinderId: e.target.value })
//                 }
//               >
//                 <option value="">Choose Cylinder</option>
//                 {lpgTypes.map((item) => (
//                   <option key={item.id} value={item.id}>
//                     {item.name} - ₹{item.price}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Inputs Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//               <input
//                 type="number"
//                 min="1"
//                 placeholder="Quantity"
//                 className="form-control py-2"
//                 value={booking.quantity}
//                 onChange={(e) =>
//                   setBooking({ ...booking, quantity: e.target.value })
//                 }
//               />

//               <input
//                 type="text"
//                 placeholder="Phone Number"
//                 className="form-control py-2"
//                 onChange={(e) =>
//                   setBooking({ ...booking, phone: e.target.value })
//                 }
//               />

//               <input
//                 type="text"
//                 placeholder="Delivery Address"
//                 className="form-control py-2"
//                 onChange={(e) =>
//                   setBooking({ ...booking, address: e.target.value })
//                 }
//               />

//               <select
//                 className="form-control py-2"
//                 onChange={(e) =>
//                   setBooking({ ...booking, payment: e.target.value })
//                 }
//               >
//                 <option value="">Select Payment</option>
//                 {payments.map((item, i) => (
//                   <option key={i} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* TOTAL */}
//             <div className="my-5 text-lg font-bold">
//               Total Price: ₹{totalPrice}
//             </div>

//             {/* BUTTONS */}
//             <div className="flex justify-end gap-5">

//               <button className="flex items-center gap-1 bg-sky-700 text-white p-3 rounded-lg">
//                 <FaAnglesLeft />
//                 Back
//               </button>

//               <button
//                 onClick={handleSubmit}
//                 className="flex items-center gap-1 bg-green-700 text-white p-3 rounded-lg"
//               >
//                 Book Now <span className="text-yellow-300">₹</span>
//               </button>

//             </div>

//           </div>
//         </div>
//       </div>

      
//       <div className="min-h-[80vh] p-5 bg-blue-100">
//         <div className="border p-4 md:grid grid-cols-4 gap-6 bg-black rounded">

//           {/* IMAGE SECTION */}
//           <div className="col-span-1">
//             <img
//               src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpnYE48_mCU71CYoDfY6XsA6JwUr-zyR66Qw&s"
//               alt="LPG"
//               className="w-full rounded"
//             />
//           </div>

//           {/* FORM SECTION */}
//           <div className="col-span-3">

//             <h1 className="text-center font-bold text-xl mb-4">
//               LPG Cylinder Booking
//             </h1>

//             {/* Cylinder */}
//             <div className="mb-4">
//               <label className="font-medium">Select Cylinder</label>
//               <select
//                 className="w-full p-2 border rounded mt-1"
//                 onChange={(e) =>
//                   setBooking({ ...booking, cylinderId: e.target.value })
//                 }
//               >
//                 <option value="">Choose Cylinder</option>
//                 {lpgTypes.map((item) => (
//                   <option key={item.id} value={item.id}>
//                     {item.name} - ₹{item.price}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Inputs Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//               <input
//                 type="number"
//                 min="1"
//                 placeholder="Quantity"
//                 className="form-control py-2"
//                 value={booking.quantity}
//                 onChange={(e) =>
//                   setBooking({ ...booking, quantity: e.target.value })
//                 }
//               />

//               <input
//                 type="text"
//                 placeholder="Phone Number"
//                 className="form-control py-2"
//                 onChange={(e) =>
//                   setBooking({ ...booking, phone: e.target.value })
//                 }
//               />

//               <input
//                 type="text"
//                 placeholder="Delivery Address"
//                 className="form-control py-2"
//                 onChange={(e) =>
//                   setBooking({ ...booking, address: e.target.value })
//                 }
//               />

//               <select
//                 className="form-control py-2"
//                 onChange={(e) =>
//                   setBooking({ ...booking, payment: e.target.value })
//                 }
//               >
//                 <option value="">Select Payment</option>
//                 {payments.map((item, i) => (
//                   <option key={i} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* TOTAL */}
//             <div className="my-5 text-lg font-bold">
//               Total Price: ₹{totalPrice}
//             </div>

//             {/* BUTTONS */}
//             <div className="flex justify-end gap-5">

//               <button className="flex items-center gap-1 bg-sky-700 text-white p-3 rounded-lg">
//                 <FaAnglesLeft />
//                 Back
//               </button>

//               <button
//                 onClick={handleSubmit}
//                 className="flex items-center gap-1 bg-green-700 text-white p-3 rounded-lg"
//               >
//                 Book Now <span className="text-yellow-300">₹</span>
//               </button>

//             </div>

//           </div>
//         </div>
//       </div>

//       <Footer />


//     </>
//   );
// }

// export default LPGBookingPage;

//togl effectm my code
// import React, { useState,useEffect } from "react";
// import Header from "../Componets/Header";
// import Footer from "../Componets/Footer";
// import { FaAnglesLeft } from "react-icons/fa6";
// import { usergasBookingApi} from "../../services/allApi";
// import { toast } from 'react-toastify';
// import UserContext from "../../contextApi/UserContext";
// import { useContext } from "react";


// function LPGBookingPage() {
//   const domestic = [{ id: 1, name: "Domestic 14.2kg", price: 1100 }, ];
//   const commercial =[{ id: 2, name: "Commercial 19kg", price: 1600}]
//   const small=[{ id: 3, name: "Mini 5kg", price: 450 }]


//   const payments = ["COD", "online"];
//   const [domesticlpg,setDomesticLpg]=useState(false)
//   const [commerciallpg,setCommercialLpg]=useState(true)
//   const [smalllpg,setSmallLpg]=useState(false)

//   const [booking, setBooking] = useState({ cylinderId: "", quantity: 1, phone: "", address: "", payment: "" ,usermail:""});
//   const user = JSON.parse(sessionStorage.getItem("user"))

//  let currentList = [];

// if (domesticlpg) {
//   currentList = domestic;
// } else if (commerciallpg) {
//   currentList = commercial;
// } else {
//   currentList = small;
// }

// const selectedCylinder = currentList.find(
//   (item) => item.id == booking.cylinderId
// );

// const totalPrice = selectedCylinder
//   ? selectedCylinder.price * booking.quantity
//   : 0;
  



 
// //contextapi instance
// const { user } = useContext(userContext)

// useEffect(() => {

//   if (user) {
//     setBooking((prev) => ({
//       ...prev,
//       usermail: user.email || "",
//       phone: user.phone || ""
//     }))
//   }

// }, [user])

//   const handleSubmit = async() => {
//   const {cylinderId,quantity,phone,address,payment,usermail}=booking
//   if(!cylinderId || ! quantity || ! phone || !address  || !payment || !usermail){
//     toast.warning("fill all inputs")
//   }
//   else{
//   try{
//  const response =  await usergasBookingApi(booking)
//       if(response.status===200){
//         console.log(response)
//       toast.success("LPG Booking Submitted successfull")
//       }  
//   }
//   catch(err){
//     console.log(err)
//    toast.error("Bookin failed")
//   }
       
        
//   }

//     // console.log("FINAL BOOKING:", data);
//     // alert("Order placed successfully!");
//   };

//   return (
//     <>
//       <Header />

//         <div className="min-h-[80vh] p-5 bg-blue-100">
//         <div className="border p-4 md:grid grid-cols-4 gap-6 bg-black text-white rounded border-white">

//           {/* IMAGE */}
//           <div className="col-span-1">
//             <img
//               src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpnYE48_mCU71CYoDfY6XsA6JwUr-zyR66Qw&s"
//               alt="LPG"
//               className="w-full rounded"
//             />
//           </div>

//           {/* FORM */}
//           <div className="col-span-3">

//             <h1 className="text-center font-bold text-xl mb-4">
//               LPG Cylinder Booking
//             </h1>
//                     {/* sellbook Bookstatus purchasehistory bordertogling */}

//         <div className='flex justify-center items-center my-5'>
//           <div onClick={() => {
//             setDomesticLpg(true)
//             setCommercialLpg(false)
//             setSmallLpg(false)
//           }}
//             className={domesticlpg ? 'p-3 border-l border-r border-t rounded-sm border-gray-600 text-blue-600 cursor-pointer'
//               : 'p-3 border-b border-gray-600 cursor-pointer'}>
//     Domestic LPG
//           </div>

//           <div onClick={() => {
//             setDomesticLpg(false)
//             setCommercialLpg(true)
//             setSmallLpg(false)
//           }}
//             className={commerciallpg ? 'p-3 border-l border-r border-t rounded-sm border-gray-600 text-blue-600 cursor-pointer'
//               : 'p-3 border-b border-gray-600 cursor-pointer'} >
//         Commercial LPG
//           </div>

//           <div onClick={() => {
//             setDomesticLpg(false)
//             setCommercialLpg(false)
//             setSmallLpg(true)
//           }}
//             className={smalllpg ? 'p-3 border-l border-r border-t rounded-sm border-gray-600 text-blue-600 cursor-pointer'
//               : 'p-3 border-b border-gray-600 cursor-pointer'} >
//        Small LPG
//           </div>
//         </div>
// {
//   domesticlpg &&

                
//                <div className="mb-4">
                
//               <label className="font-medium">Select Cylinder</label>
//               <select
//                 className="w-full p-2 border rounded mt-1 text-black  bg-blue-300 mb-3"
//                 onChange={(e) =>
//                   setBooking({ ...booking, cylinderId: e.target.value }) }>
//                 <option value="">Choose Cylinder</option>
//                 {domestic.map((item) => (
//                   <option key={item.id} value={item.id}>
//                     {item.name} - ₹{item.price}
//                   </option>
//                 ))}
//               </select>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               
//                    <input type="text" placeholder="usermail"  className="form-control py-2 bg-blue-300 text-black"  
//                 onChange={(e) =>setBooking({ ...booking, usermail: e.target.value }) }  />
//               <input type="number" min="1" placeholder="Quantity"  className="form-control py-2 bg-blue-300 text-black"  value={booking.quantity}
//                 onChange={(e) =>setBooking({ ...booking, quantity: e.target.value }) }  />

//              <input type="text"  placeholder="Phone Number" className="form-control py-2 text-black  bg-blue-300 "  
//              onChange={(e) => setBooking({ ...booking, phone: e.target.value })} />

//               <input type="text"  placeholder="Delivery Address"  className="form-control py-2 text-black  bg-blue-300"
//                 onChange={(e) =>setBooking({ ...booking, address: e.target.value })} />

//               <select
//                 className="form-control py-2 text-black  bg-blue-300"
//                 onChange={(e) =>
//                   setBooking({ ...booking, payment: e.target.value })
//                 }
//               >
//                 <option value="">Select Payment</option>
//                 {payments.map((item, i) => (
//                   <option key={i} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
             
//             </div>
//               <div className="my-5 text-lg font-bold">
//               Total Price: ₹{totalPrice}
//             </div>
//             </div>
            

            
// }

// {
//   commerciallpg &&
//                <div className="mb-4">
//                <label className="font-medium">Select Cylinder</label>
//                <select
//                 className="w-full p-2 border rounded mt-1 text-black  bg-blue-300 mb-3"
//                 onChange={(e) =>
//                   setBooking({ ...booking, cylinderId: e.target.value }) }>
//                 <option value="">Choose Cylinder</option>
//                 {commercial.map((item) => (
//                   <option key={item.id} value={item.id}>
//                     {item.name} - ₹{item.price}
//                   </option>
//                 ))}
//               </select>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                <input type="text" placeholder="usermail"  className="form-control py-2 bg-blue-300 text-black"  
//                 onChange={(e) =>setBooking({ ...booking, usermail: e.target.value }) }  />

//                <input type="number" min="1" placeholder="Quantity"  className="form-control py-2 bg-blue-300 text-black"  value={booking.quantity}
//                 onChange={(e) =>setBooking({ ...booking, quantity: e.target.value }) }  />

//              <input type="text"  placeholder="Phone Number" className="form-control py-2 text-black  bg-blue-300 "  
//              onChange={(e) => setBooking({ ...booking, phone: e.target.value })} />

//               <input type="text"  placeholder="Delivery Address"  className="form-control py-2 text-black  bg-blue-300"
//                 onChange={(e) =>setBooking({ ...booking, address: e.target.value })} />

//               <select
//                 className="form-control py-2 text-black  bg-blue-300"
//                 onChange={(e) =>
//                   setBooking({ ...booking, payment: e.target.value })
//                 }
//               >
//                 <option value="">Select Payment</option>
//                 {payments.map((item, i) => (
//                   <option key={i} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
//             </div>
//               <div className="my-5 text-lg font-bold">
//               Total Price: ₹{totalPrice}
//             </div>
//             </div>
// }
// {
//   smalllpg &&
//               <div className="mb-4">
//               <label className="font-medium">Select Cylinder</label>
//               <select
//                 className="w-full p-2 border rounded mt-1 text-black  bg-blue-300 mb-3"
//                 onChange={(e) =>
//                   setBooking({ ...booking, cylinderId: e.target.value }) }>
//                 <option value="">Choose Cylinder</option>
//                 {small.map((item) => (
//                   <option key={item.id} value={item.id}>
//                     {item.name} - ₹{item.price}
//                   </option>
//                 ))}
//               </select>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                    <input type="text" placeholder="usermail"  className="form-control py-2 bg-blue-300 text-black"  
//                 onChange={(e) =>setBooking({ ...booking, usermail: e.target.value }) }  />  

//               <input type="number" min="1" placeholder="Quantity"  className="form-control py-2 bg-blue-300 text-black"  value={booking.quantity}
//                 onChange={(e) =>setBooking({ ...booking, quantity: e.target.value }) }  />

//              <input type="text"  placeholder="Phone Number" className="form-control py-2 text-black  bg-blue-300 "  
//              onChange={(e) => setBooking({ ...booking, phone: e.target.value })} />

//               <input type="text"  placeholder="Delivery Address"  className="form-control py-2 text-black  bg-blue-300"
//                 onChange={(e) =>setBooking({ ...booking, address: e.target.value })} />

//               <select
//                 className="form-control py-2 text-black  bg-blue-300"
//                 onChange={(e) =>
//                   setBooking({ ...booking, payment: e.target.value })
//                 }
//               >
//                 <option value="">Select Payment</option>
//                 {payments.map((item, i) => (
//                   <option key={i} value={item}>
//                     {item}
//                   </option>
//                 ))}
//               </select>
//             </div>
//               <div className="my-5 text-lg font-bold">
//               Total Price: ₹{totalPrice}
//             </div>
//             </div>
// }

//          {/* BUTTONS */}
//             <div className="flex justify-end gap-5">

//               <button className="flex items-center gap-1 bg-sky-700 text-white p-3 rounded-lg">
//                 <FaAnglesLeft />
//                 Back
//               </button>

//               <button
//                 onClick={handleSubmit}
//                 className="flex items-center gap-1 bg-green-700 text-white p-3 rounded-lg"
//               >
//                 Book Now <span className="text-yellow-300">₹</span>
//               </button>

//             </div>

//           </div>
//         </div>
//       </div>

//       <Footer />
//     </>
//   );
// }

// export default LPGBookingPage;


import React, { useState, useEffect, useContext } from "react";
import Header from "../Componets/Header";
import Footer from "../Componets/Footer";
import { FaAnglesLeft } from "react-icons/fa6";
import { usergasBookingApi } from "../../services/allApi";
import { toast } from "react-toastify";
import { userContext } from "../../contextApi/UserContext";
import { useNavigate } from "react-router-dom";

function LPGBookingPage() {

  const navigate = useNavigate()

  const domestic = [{ id: 1, name: "Domestic 14.2kg", price: 1100 }];
  const commercial = [{ id: 2, name: "Commercial 19kg", price: 1600 }];
  const small = [{ id: 3, name: "Mini 5kg", price: 450 }];

  const payments = ["COD", "online"];

  const [domesticlpg, setDomesticLpg] = useState(false);
  const [commerciallpg, setCommercialLpg] = useState(true);
  const [smalllpg, setSmallLpg] = useState(false);

  const [booking, setBooking] = useState({ cylinderId: "", quantity: 1, phone: "",  address: "", payment: "", usermail: "" ,date:""});

  //const storedUser = JSON.parse(sessionStorage.getItem("user"));
  const data = JSON.parse(localStorage.getItem("orders") || "[]");

  // context usage
  const { user, setUser } = useContext(userContext);

 useEffect(() => {
  const storedUser = JSON.parse(sessionStorage.getItem("user"));
    console.log("Stored User:", storedUser);

  const finalUser = user || storedUser;

  if (finalUser) {
    setBooking((prev) => ({
      ...prev,
      usermail: finalUser.email || "",
      phone: finalUser.phone || ""
    }));
  }
}, [user]);



  let currentList = [];

  if (domesticlpg) currentList = domestic;
  else if (commerciallpg) currentList = commercial;
  else currentList = small;

  const selectedCylinder = currentList.find(
    (item) => item.id == booking.cylinderId
  );

const totalPrice = selectedCylinder
  ? selectedCylinder.price * Number(booking.quantity)
  : 0;

  // const handleSubmit = async () => {
  //   const { cylinderId, quantity, phone, address, payment, usermail } = booking;

  //   if (!cylinderId || !quantity || !phone || !address || !payment || !usermail) {
  //     toast.warning("fill all inputs");
  //   } else {
  //     try {

     
      

      
  //       const response = await usergasBookingApi(booking);

  //       if (response?.status === 200) {
  //         toast.success("LPG Booking Submitted successfully");
  //       }
  //     } catch (err) {
  //       console.log(err);
  //       toast.error("Booking failed");
  //     }
  //   }
  // };


 const handleSubmit = async () => {
  const { cylinderId, quantity, phone, address, payment, usermail ,date} = booking;

  if (!cylinderId || !quantity || !phone || !address || !payment || !usermail || !date ) {
    toast.warning("Fill all inputs");
    return;
  }

  try {
    const bookingData = { ...booking, totalPrice };
    console.log("SENDING:", bookingData);

    const response = await usergasBookingApi(bookingData);

    if (response?.status === 200) {
      toast.success("Lpg booked successfully");
     navigate("/Userprofile");
      setBooking({cylinderId: "", quantity: 1,  phone: "",  address: "", payment: "", usermail: "", date:"" });
    } else {
      toast.error("Booking failed");
    }

  } catch (err) {
    console.log(err);
    toast.error("Booking failed (server error)");
  }
};
  return (
    <>
      <Header />

      <div className="min-h-[80vh] p-5 bg-blue-100">
        <div className="border p-4 md:grid grid-cols-4 gap-6 bg-black text-white rounded">

          <div className="col-span-1">
            <img
              src="https://www.hitch.zone/public/outerassets/assets/img/Images/LPG.jpeg"
              alt="LPG"
              className="w-full rounded"
            />
          </div>

          <div className="col-span-3">

            <h1 className="text-center font-bold text-xl mb-4">
              LPG Cylinder Booking
            </h1>

            <div className="flex justify-center gap-2 my-5">

              <div onClick={() => {
                setDomesticLpg(true);
                setCommercialLpg(false);
                setSmallLpg(false);
              }}
                className={domesticlpg ? "text-blue-500 border p-2 cursor-pointer" : "border-b p-2 cursor-pointer"}>
                Domestic
              </div>

              <div onClick={() => {
                setDomesticLpg(false);
                setCommercialLpg(true);
                setSmallLpg(false);
              }}
                className={commerciallpg ? "text-blue-500 border p-2 cursor-pointer" : "border-b p-2 cursor-pointer"}>
                Commercial
              </div>

              <div onClick={() => {
                setDomesticLpg(false);
                setCommercialLpg(false);
                setSmallLpg(true);
              }}
                className={smalllpg ? "text-blue-500 border p-2 cursor-pointer" : "border-b p-2 cursor-pointer"}>
                Small
              </div>

            </div>

            {/* DOMESTIC */}
            {domesticlpg && (
              <div>
                <select
                  className="w-full p-2 text-black bg-blue-300 mb-3"
                  onChange={(e) =>
                    setBooking({ ...booking, cylinderId: e.target.value })
                  }
                >
                  <option>Select Domestic Cylinder</option>
                  {domestic.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} - ₹{item.price}
                    </option>
                  ))}
                </select>

                <div className="grid grid-cols-2 gap-3">

                  <input className="p-2 text-black bg-blue-300 cursor-pointer"
                    placeholder="Email"
                     value={booking.usermail}
                    onChange={(e) =>
                      setBooking({ ...booking, usermail: e.target.value })
                    }
                  />

                  <input className="p-2 text-black bg-blue-300 cursor-pointer"
                    placeholder="Quantity"
                    type="number"
                    value={booking.quantity}
                    onChange={(e) =>
                      setBooking({ ...booking, quantity: e.target.value })
                    }
                  />

                  <input className="p-2 text-black bg-blue-300 cursor-pointer"
                    placeholder="Phone"
                     value={booking.phone}
                    onChange={(e) =>
                      setBooking({ ...booking, phone: e.target.value })
                    }
                  />

                  <input className="p-2 text-black bg-blue-300 cursor-pointer"
                    placeholder="Address" 
                    onChange={(e) =>
                      setBooking({ ...booking, address: e.target.value })
                    }
                  />



                <div className="relative">
  {!booking.date && (
    <span className="absolute left-35 top-3 text-gray-500 pointer-events-none">
      Select delivery date
    </span>
  )}

  <input
    type="date"
    value={booking.date}
    className="p-3 text-black bg-blue-300 w-full"
    onChange={(e) =>
      setBooking({ ...booking, date: e.target.value })
    }
  />
</div>

                  <select
                    className="p-2 text-black bg-blue-300 col-span-1"
                    onChange={(e) =>
                      setBooking({ ...booking, payment: e.target.value })
                    }
                  >
                    <option>Select Payment</option>
                    {payments.map((p, i) => (
                      <option key={i}>{p}</option>
                    ))}
                  </select>

                </div>

                <div className="mt-3 font-bold">
                  Total: ₹{totalPrice}
                </div>
              </div>
            )}

            {/* COMMERCIAL */}
            {commerciallpg && (
              <div>
                <select
                  className="w-full p-2 text-black bg-blue-300 mb-3"
                  onChange={(e) =>
                    setBooking({ ...booking, cylinderId: e.target.value })
                  }
                >
                  <option>Select Commercial Cylinder</option>
                  {commercial.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} - ₹{item.price}
                    </option>
                  ))}
                </select>

                <div className="grid grid-cols-2 gap-3">

                  <input className="p-2 text-black bg-blue-300"
                    placeholder="Email"
                     value={booking.usermail}
                    onChange={(e) =>
                      setBooking({ ...booking, usermail: e.target.value })
                    }
                  />

                  <input className="p-2 text-black bg-blue-300"
                    placeholder="Quantity"
                    type="number"
                    value={booking.quantity}
                    onChange={(e) =>
                      setBooking({ ...booking, quantity: e.target.value })
                    }
                  />

                  <input className="p-2 text-black bg-blue-300"
                    placeholder="Phone"
                     value={booking.phone}
                    onChange={(e) =>
                      setBooking({ ...booking, phone: e.target.value })
                    }
                  />

                  <input className="p-2 text-black bg-blue-300"
                    placeholder="Address"
                    onChange={(e) =>
                      setBooking({ ...booking, address: e.target.value })
                    }
                  />
                   
                <div className="relative">
  {!booking.date && (
    <span className="absolute left-35 top-3 text-gray-500 pointer-events-none">
      Select delivery date
    </span>
  )}

  <input
    type="date"
    value={booking.date}
    className="p-3 text-black bg-blue-300 w-full"
    onChange={(e) =>
      setBooking({ ...booking, date: e.target.value })
    }
  />
</div>

                  <select className="p-2 text-black bg-blue-300 col-span-1"
                    onChange={(e) =>
                      setBooking({ ...booking, payment: e.target.value })
                    }
                  >
                    <option>Select Payment</option>
                    {payments.map((p, i) => (
                      <option key={i}>{p}</option>
                    ))}
                  </select>

                </div>

                <div className="mt-3 font-bold">
                  Total: ₹{totalPrice}
                </div>
              </div>
            )}

            {/* SMALL */}
            {smalllpg && (
              <div>
                <select
                  className="w-full p-2 text-black bg-blue-300 mb-3"
                  onChange={(e) =>
                    setBooking({ ...booking, cylinderId: e.target.value })
                  }
                >
                  <option>Select Small Cylinder</option>
                  {small.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} - ₹{item.price}
                    </option>
                  ))}
                </select>

                <div className="grid grid-cols-2 gap-3">

                  <input className="p-2 text-black bg-blue-300"
                    placeholder="Email"
                      value={booking.usermail}
                    onChange={(e) =>
                      setBooking({ ...booking, usermail: e.target.value })
                    }
                  />

                  <input className="p-2 text-black bg-blue-300"
                    placeholder="Quantity"
                    type="number"
                    value={booking.quantity}
                    onChange={(e) =>
                      setBooking({ ...booking, quantity: e.target.value })
                    }
                  />

                  <input className="p-2 text-black bg-blue-300"
                    placeholder="Phone"
                     value={booking.phone}
                    onChange={(e) =>
                      setBooking({ ...booking, phone: e.target.value })
                    }
                  />

                  <input className="p-2 text-black bg-blue-300"
                    placeholder="Address"
                    onChange={(e) =>
                      setBooking({ ...booking, address: e.target.value })
                    }
                  />

                
                <div className="relative">
  {!booking.date && (
    <span className="absolute left-35 top-3 text-gray-500 pointer-events-none">
      Select delivery date
    </span>
  )}

  <input
    type="date"
    value={booking.date}
    className="p-3 text-black bg-blue-300 w-full"
    onChange={(e) =>
      setBooking({ ...booking, date: e.target.value })
    }
  />
</div>

                  <select className="p-2 text-black bg-blue-300 col-span-1"
                    onChange={(e) =>
                      setBooking({ ...booking, payment: e.target.value })
                    }
                  >
                    <option>Select Payment</option>
                    {payments.map((p, i) => (
                      <option key={i}>{p}</option>
                    ))}
                  </select>

                </div>

                <div className="mt-3 font-bold">
                  Total: ₹{totalPrice}
                </div>
              </div>
            )}

            <div className="flex justify-end mt-5 gap-3">
              <button className="bg-sky-700 p-2 rounded flex items-center gap-1">
                <FaAnglesLeft /> Back
              </button>

              <button
                onClick={handleSubmit}
                className="bg-green-700 p-2 rounded"
              >
                Book Now
              </button>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default LPGBookingPage;