import React from 'react'
import Adminheader from '../Components/Adminheader'
import Footer from '../../Users/Componets/Footer'
import Adminslidebar from '../Components/Adminslidebar'
import { CiUser } from "react-icons/ci";
import { allRegisterdUserListApi } from '../../services/allApi';
import { alluserslpgBookingListApi } from '../../services/allApi';
import {  listCompliantApi } from '../../services/allApi';
import { useEffect,useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import {  BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { toast } from 'react-toastify';


function Dashboard() {

        const [userCount, setUserCount] = useState(0);
        const [bookingCount,setBookingCount] = useState(0);
        const [complaintCount, setComplaintCount] = useState(0);

        const chartData = [
  { name: "Users", value: userCount },
  { name: "Bookings", value: bookingCount },
];

const COLORS = ["#8B5CF6", "#EC4899"];

const deliveryData = [
  { day: "Mon", delivered: 12 },
  { day: "Tue", delivered: 18 },
  { day: "Wed", delivered: 10 },
  { day: "Thu", delivered: 25 },
  { day: "Fri", delivered: 20 },
  { day: "Sat", delivered: 15 },
  { day: "Sun", delivered: 8 },
];

     useEffect(() => {
    getUserCount();
    getBookingListCount()
  
}, []);

        // user list count
        const getUserCount = async ()=>{
              try{
                  const response = await allRegisterdUserListApi()
                //  console.log(response)
                  if(response.status===200){
                    setUserCount(response.data.length)
                  }
              }
              catch(err){
                console.log(err)
        
              }
            }

            //booking list count

            const getBookingListCount = async ()=>{
              try{
                  const response = await alluserslpgBookingListApi()
                  console.log(sessionStorage.getItem("token"));
                 // console.log(response)
                  if(response.status===200){
                    setBookingCount(response.data.length)
                  }
              }
              catch(err){
                console.log(err)
              }
            }

            // get complient list

           const getComplaints = async () => {
  const token = sessionStorage.getItem("token");

  const reqHeader = {
    Authorization: `Bearer ${token}`
  };

  const result = await listCompliantApi(reqHeader);

  if (result.status === 200) {
    setComplaintCount(result.data.length);
  }
};

useEffect(() => {
  getComplaints();
}, []);
            

  return (
    <>
     <div className=''>
       <Adminheader/>
        <div className='min-h-[60vh] md:grid grid-cols-4'>
          <div className='col-span-1'>
             <Adminslidebar/>
          </div>
          <div className='col-span-3  '>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-5 p-5'>
            <div className=' w-full bg-violet-600 py-10 text-white rounded-xl shadow '>
              <h1 className='text-center justify-center flex gap-3 items-center text-2xl '>
              <CiUser />
                All users
                </h1>
                   <h2 className='text-center text-4xl font-bold mt-3'>
              {userCount}
            </h2>
           </div>
             <div className=' w-full bg-pink-600 py-10 text-white rounded-xl shadow '>
              <h1 className='text-center justify-center flex gap-3 items-center text-2xl '>
              <CiUser />
                BookingList
                </h1>
                        <h2 className='text-center text-4xl font-bold mt-3'>
              {bookingCount}
            </h2>
           </div>
            <div className=' w-full bg-green-600 py-10 text-white rounded-xl shadow '>
              <h1 className='text-center justify-center flex gap-3 items-center text-2xl '>
              <CiUser />
          customer complient
          <div className='flex justify-center items-center'>
 <h1>4</h1>
          </div>
         
                </h1>
           </div>
             {/* <div className=' w-full bg-red-600 py-10 text-white rounded-xl shadow '>
              <h1 className='text-center justify-center flex gap-3 items-center text-2xl '>
              <CiUser />
          Pending order
                </h1>
           </div> */}
             {/* <div className=' w-full bg-yellow-600 py-10 text-white rounded-xl shadow '>
              <h1 className='text-center justify-center flex gap-3 items-center text-2xl '>
              <CiUser />
          customer complint
                </h1>
               </div> */}
{/* 
             <div className=' w-full bg-rose-400 py-10 text-white rounded-xl shadow '>
              <h1 className='text-center justify-center flex gap-3 items-center text-2xl '>
              <CiUser />
          new enquiry
                </h1>
               </div> */}

            {/* <div className=' w-full bg-yellow-600 py-10 text-white rounded-xl shadow '>
              <h1 className='text-center justify-center flex gap-3 items-center text-2xl '>
              <CiUser />
        sales man collection report
                </h1>
               </div> */}

               
<div className='mt-20'>
  <p className="text-2xl text-blue-500 font-bold text-center mb-4">
users & bookinglist
  </p>
  <ResponsiveContainer width="100%" height={300} >
   

  <PieChart >

    <Pie
      data={chartData}
      dataKey="value"
      nameKey="name"
      cx="50%"
      cy="50%"
      outerRadius={100}
      label
    >
      {chartData.map((entry, index) => (
        <Cell
          key={index}
          fill={COLORS[index % COLORS.length]}
        />
      ))}
    </Pie>

    <Tooltip />
    <Legend />
  </PieChart>
</ResponsiveContainer>
</div>


<div className="bg-white shadow rounded-xl p-5 m-5 md:w-[700px] mt-20">
  <h2 className="text-2xl text-black font-bold text-center mb-4">
    Daily Cylinder Deliveries
  </h2>

  <ResponsiveContainer width="100%" height={350}>
    <BarChart data={deliveryData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="day" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="delivered" fill="#10B981" />
    </BarChart>
  </ResponsiveContainer>
</div>
          </div>
          </div>
        </div>

      
        
       <Footer/>
     </div>
    </>
   
  )
}

export default Dashboard