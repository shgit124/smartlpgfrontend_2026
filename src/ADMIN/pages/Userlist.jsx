// import React,{useState,useEffect} from 'react'
// import Footer from '../../Users/Componets/Footer'
// import Adminheader from '../Components/Adminheader'
// import Adminslidebar from '../Components/Adminslidebar'
// import { allRegisterdUserListApi } from '../../services/allApi';


// function Userlist() {
//  const [userList, setUserList] = useState([])


//   useEffect(() => {
//     getAllUserList()
//   }, [])

//   const getAllUserList=async()=>{
// try{

//   const response =await allRegisterdUserListApi()
//      if(response.status===200){
//    // res.status(200).json(response.data)
//       console.log(response)
//     setUserList(response.data)
//   }
// }catch(err){
//   console.log(err)
//   resizeBy.status(500).json(err)
// }
//   }
//   return (
//     <>
//     <Adminheader/>
//        <div>
//           <div className='min-h-[60vh] md:grid grid-cols-4'>
//           <div className='col-span-1'>
//              <Adminslidebar/>
//           </div>
//           <div className='col-span-3'>
//             <h1 className="text-center text-2xl">Userlist</h1>
//             <table className='w-full border'>
//               <thead>
//                 <tr className='bg-gray-500'>
//                   <th className='p-2 border'>#</th>
//                    <th className='p-2 border'>Name</th>
//                     <th className='p-2 border'>Email</th>
//                      <th className='p-2 border'>Phone</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {
//                   userList.length >0?
//                   <>
//                {
//               userList.map(item=>(

//                     <tr className='text-center'>
//                      <td className='p-2 border'>1</td>
//                     <td  className='p-2 border'>{item.name}</td>
//                     <td  className='p-2 border'>{item.email}</td>
//                      <td  className='p-2 border'>{item.phone}</td>
//                  </tr>

//                 ))

              
//                }
                
//                   </>
//                   :
//                   <>
//         <h2 className='text-center text-2xl text-red-700'>No users</h2>

//                   </>
//                 }
                
//                    {/* <tr className='text-center'>
//                   <td className='p-2 border'>2</td>
//                    <td  className='p-2 border'>Ram</td>
//                     <td  className='p-2 border'>Ram@gmail.com</td>
//                      <td  className='p-2 border'>8596321478</td>
//                  </tr> */}
//                     {/* <tr className='text-center'>
//                   <td className='p-2 border'>3</td>
//                    <td  className='p-2 border'>Ram</td>
//                     <td  className='p-2 border'>Ram@gmail.com</td>
//                      <td  className='p-2 border'>8596321478</td>
//                  </tr> */}
//                    {/* <tr className='text-center'>
//                   <td className='p-2 border'>4</td>
//                    <td  className='p-2 border'>Ram</td>
//                     <td  className='p-2 border'>Ram@gmail.com</td>
//                      <td  className='p-2 border'>8596321478</td>
//                  </tr> */}
//               </tbody>

//             </table>
//           </div>
         
//         </div> 


//     </div>
//     <Footer/>
//     </>
 
//   )
// }

// export default Userlist


// import React, { useEffect, useState } from 'react'
// import Footer from '../../Users/Componets/Footer'
// import Adminheader from '../Components/Adminheader'
// import Adminslidebar from '../Components/Adminslidebar'

// function Userlist() {
//   const [users, setUsers] = useState([])

//   useEffect(() => {
//     // Replace this with your actual API
//     fetch('https://jsonplaceholder.typicode.com/users')
//       .then(res => res.json())
//       .then(data => setUsers(data))
//       .catch(err => console.error(err))
//   }, [])

//   return (
//     <>
//       <Adminheader />
//       <div>
//         <div className='min-h-[60vh] md:grid grid-cols-4'>
//           <div className='col-span-1'>
//             <Adminslidebar />
//           </div>

//           <div className='col-span-3 p-4'>
//             <h1 className='text-xl font-bold mb-4'>User List</h1>

//             <table className='w-full border'>
//               <thead>
//                 <tr className='bg-gray-200'>
//                   <th className='p-2 border'>#</th>
//                   <th className='p-2 border'>Name</th>
//                   <th className='p-2 border'>Email</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {users.map((user, index) => (
//                   <tr key={user.id} className='text-center'>
//                     <td className='p-2 border'>{index + 1}</td>
//                     <td className='p-2 border'>{user.name}</td>
//                     <td className='p-2 border'>{user.email}</td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </>
//   )
// }

// export default Userlist
import React, { useState, useEffect } from 'react'
import Footer from '../../Users/Componets/Footer'
import Adminheader from '../Components/Adminheader'
import Adminslidebar from '../Components/Adminslidebar'
import { allRegisterdUserListApi } from '../../services/allApi'

function Userlist() {

  const [userList, setUserList] = useState([])

  useEffect(() => {
    getAllUserList()
  }, [])

  const getAllUserList = async () => {
    try {

      const response = await allRegisterdUserListApi()

      console.log(response)

      if (response.status === 200) {
        setUserList(response.data)
      }

    } catch (err) {
      console.log(err)
    }
  }

  return (
    <>
      <Adminheader />

      <div>
        <div className='min-h-[60vh] md:grid grid-cols-4'>

          <div className='col-span-1'>
            <Adminslidebar />
          </div>

          <div className='col-span-3 p-4'>

            <h1 className="text-center text-2xl mb-4">
              User List
            </h1>

            <table className='w-full border'>

              <thead >
                <tr className='bg-gray-500 text-white'>
                  <th className='p-2 border'>#</th>
                  <th className='p-2 border'>Name</th>
                  <th className='p-2 border'>City</th>
                  <th className='p-2 border'>Email</th>
                  <th className='p-2 border'>Phone</th>
                </tr>
              </thead>

              <tbody>

                {
                  userList.length > 0 ?

                    userList.map((item, index) => (

                      <tr key={index} className='text-center'>

                        <td className='p-2 border'>
                          {index + 1}
                        </td>

                        <td className='p-2 border'>
                          {item.name}
                        </td>

                        
                        <td className='p-2 border'>
                          {item.city}
                        </td>


                        <td className='p-2 border'>
                          {item.email}
                        </td>

                        <td className='p-2 border'>
                          {item.mobile}
                        </td>

                      </tr>

                    ))

                    :

                    <tr>
                      <td
                        colSpan="4"
                        className='text-center text-red-700 p-4'
                      >
                        No users found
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

export default Userlist


