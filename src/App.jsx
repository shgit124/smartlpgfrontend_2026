import { useState,useEffect } from 'react'

import './App.css'
import {Routes,Route, Link} from 'react-router-dom'
import Home from './Users/pages/Home'
import Register from './Users/pages/Register'
import Contact from './Users/pages/Contact'
import Enquiry from './Users/pages/Enquiry'
import Adminheader from './ADMIN/Components/Adminheader'
import Preloader from './Users/Componets/Preloader'
import Auth from './ADMIN/pages/Auth'
import Userprofile from './Users/pages/Userprofile'
import Vieworders from './Users/pages/Vieworders'
import Viewservices from './Users/pages/Viewservices'
import Pnf from './Components/Pnf'


import Dashboard from './ADMIN/pages/Dashboard'
import Bookinglist from './ADMIN/pages/Bookinglist'
import Userlist from './ADMIN/pages/Userlist'
import Settings from './ADMIN/pages/Settings'
import Bookinghistory from './Users/pages/Bookinghistory'
import { ToastContainer } from 'react-toastify'
import Paymentsuccess from './Users/pages/Paymentsuccess'
import Paymentfailed from './Users/pages/Paymentfailed'
import Usercomplient from './ADMIN/pages/Usercomplient'

function App() {
const [loading,setLoading]=useState(true)

useEffect(()=>{
  setTimeout(()=>{
    setLoading(false)
  },3000)
},[])

  return (
    <>
            <div className="flex flex-col min-h-screen">
         
   
      <main className="flex-grow">
           <Routes>
           <Route path='/' element={loading?<Preloader/>:<Home/>}/>
            {/* <Route path='/login' element={<Auth/>}/> */}
      {/* <Route path="/login" element={<Home />} /> */}
          <Route path="/login" element={<Home />} />
           <Route path='/register' element={<Register/>} />
            <Route path='/contact' element={<Contact/>} />
            <Route path='/Enquiry' element={<Enquiry/>} />
            <Route path='/Userprofile' element={<Userprofile/>} />
            <Route path='/vieweorder/:id/view' element={<Vieworders/>} />
            <Route path='/viewservices/:id/view' element={<Viewservices/>} />
            {/* <Route path='/Booking-history/:id/view' element={<Bookinghistory/>} /> */}
            <Route path='/Booking-history/:id/view' element={<Bookinghistory/>} />
             <Route path='/payment-success' element={<Paymentsuccess/>} />
             <Route path='/payment-error' element={<Paymentfailed/>} />

            <Route path='/*' element={<Pnf/>} />
            


            //Admin
            <Route path='/Admin-dashboard' element={loading?<Preloader/>:<Dashboard/>} />
            <Route path='/Admin-Bookinglist' element={<Bookinglist/>} />
            <Route path='/Admin-userlist' element={<Userlist/>} />
            <Route path='/Admin-settings' element={<Settings/>} />
           <Route path='/Admin-servicelist' element={<Usercomplient/>} />

        </Routes>
      </main>
      <ToastContainer/>
    </div>
    </>
  )
}

export default App
