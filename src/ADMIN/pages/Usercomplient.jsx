import React from 'react'
import { useState,useEffect } from 'react'
import Adminheader from '../Components/Adminheader'
import Adminslidebar from '../Components/Adminslidebar'
import Footer from '../../Users/Componets/Footer'
import { listCompliantApi } from '../../services/allApi'
import { toast } from 'react-toastify';







function Usercomplient() {


 const [userserviceList, setUserserviceList] = useState([])


 useEffect(() => {
  getAllComplientList()
   }, [])
  const getAllComplientList = async()=>{

    try{

      const response = await listCompliantApi()
      console.log(response)
      if(response.status===200){
        setUserserviceList(response.data)
      }


    }catch(err){
      console.log(err)
toast.error("something went wrong")
    }
  }
  return (
    <>
    <Adminheader/>
     <div className='min-h-[60vh] md:grid grid-cols-4'>
       <div className='col-span-1'>
            <Adminslidebar />
          </div>
          <div className='text-center  col-span-3 p-4'>
           <h3>
            user complient list
          </h3>
          <table className='w-full border'>
          <thead>
            <tr>
              <th>sl no</th>
                <th>Name</th>
                 <th>Email</th>
                 <th>service</th>
                 <th>date</th>
                 <th>Time</th>
           </tr>
         </thead>
          <tbody>
{
  userserviceList.length > 0 ?
    userserviceList.map((item,index)=>(
      <tr key={index}>
        <td>{index+1}</td>
        <td>{item?.name}</td>
        <td>{item?.email}</td>
        <td>{item?.complient}</td>
        <td>{item?.date}</td>
        <td>{item?.time}</td>
      </tr>
    ))
    :
    <tr>
      <td colSpan="6" className="text-center text-red-700">
        No complaint registered yet
      </td>
    </tr>
}
</tbody>
          </table>
          </div>
          
     </div>
    <Footer/>
    </>
   
  )
}

export default Usercomplient