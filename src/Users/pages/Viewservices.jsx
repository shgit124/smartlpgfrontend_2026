
import React, { useState } from 'react'
import Header from '../Componets/Header'
import Footer from '../Componets/Footer'
 import { toast } from 'react-toastify';
 import { bookCompliantApi } from '../../services/allApi';
import { useNavigate } from 'react-router-dom';


function Viewservices() {
  const [formData, setFormData] = useState({ name: '', email: '', complient: '', date: '', time: '' })

  // const handleChange = (e) => {
  //       setFormData({
  //     ...formData,
  //     [e.target.name]: e.target.value
  //   })
  // }
  const navigate=useNavigate()

  const handleSubmit = async(e) => {
    e.preventDefault()
    const {name,email,complient,date,time}=formData
    if(!name|| !email || !complient || !date|| !time){
      toast.warning("Fill all input filed")
    }
    else{

      const response = await bookCompliantApi(formData)
      console.log(response)
          if(response.status===200){
             toast.success("services booked successfully")
                setFormData({name: '', email: '', complient: '', date: '',time: ''})
                navigate('/Userprofile')
            }
    
    }
    //console.log("Booking Data:", formData)
    // alert("Service booked successfully!")
  }

  return (
    <>
      <Header />
       <h1 className='text-center'>Book your services</h1>
      <div className='min-h-[80vh] flex justify-center items-center bg-black-100'>
        <form 
     
          className='bg-white p-8 rounded-2xl shadow-md w-[400px] space-y-4'
        >
          <h1 className='text-2xl font-bold text-center'>Book a Service</h1>

         <input type="text" name="name"  placeholder="Your Name" value={formData.name} onChange={(e)=>{setFormData({...formData,name:e.target.value})}}
            className='w-full p-2 border rounded bg-gray-500' required />

          <input type="email" name="email" placeholder="Your Email"  value={formData.email} onChange={(e)=>{setFormData({...formData,email:e.target.value})}}
            className='w-full p-2 border rounded  bg-gray-500' required />

          <select name="service" typeof='type your complinet' value={formData.complient} onChange={(e)=>{setFormData({...formData,complient:e.target.value})}} className='w-full p-2 border rounded 
           bg-gray-500' 
            required>
            <option value="Lpg connection related">Lpg connection related</option>
            <option value="Lpg Leakage">Lpg Leakage</option>
            <option value="update lpg quantity">update lpg quantity</option>
            <option value="gas refilling">gas refilling</option>
            <option value="check lpg volume">check lpg volume</option>

          </select>

          <input type="date" name="date"  value={formData.date} onChange={(e)=>{setFormData({...formData,date:e.target.value})}} className='w-full p-2 border rounded 
           bg-gray-500' required  />

          <input type="time" name="time" value={formData.time} onChange={(e)=>{setFormData({...formData,time:e.target.value})}} className='w-full p-2 border rounded 
           bg-gray-500' required  />

          <button
            type="submit"
            className='w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700' onClick={handleSubmit}
          >
            Book Now
          </button>
        </form>
      </div>

      <Footer />
    </>
  )
}

export default Viewservices