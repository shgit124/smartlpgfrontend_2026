

import React,{ useState } from 'react'
import Header from '../Componets/Header'
import Footer from '../Componets/Footer'
import { userRegisterApi } from '../../services/allApi'
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react'
import { getUserProfileApi } from '../../services/allApi';

function Register() {

   const State = [
        "Kerala",
        "ThamilNadu",
        "karnataka",
        "Thelungana",
        "Andrapradesh",
       ]
  const POA =[
    "passport",
    "VoterID",
    "Licence",
    "AdharCard",
    "PAN card"
  ]



 const [formData, setFormData] = useState({ name: "", middleName: "", lastName: "", dob: "", motherName: "", houseNo: "", street: "", city: "", district: "", pincode: "", state: "", poaCategory: "", 
  poaDetails: "", mobile: "", telephone: "", email: "", poiCategory: "", idNumber: "" });
  // const nameChanged = (e) => {
  //   console.log(e.target.value)
  // }

  const navigate=useNavigate()

       const handleRegister= async(e)=>{
        e.preventDefault()
  // console.log(formData)
       const { name, middleName, lastName, dob, motherName, houseNo, street, city, district, 
        pincode, state, poaCategory, poaDetails,mobile, telephone, email, poiCategory, idNumber } = formData
       if(!name || !middleName || !lastName || !dob || !motherName || !houseNo || !street || !city || !district || !pincode || !state || 
            !poaCategory || !poaDetails || !mobile || !telephone || !email || !poiCategory || !idNumber){
                toast.warning("please fill all inputs")
            }
       else{
        try{
       const response = await userRegisterApi (formData)
        if(response?.status === 200){
          toast.success("Application submitted succesfully!!!")
            sessionStorage.setItem( "user", JSON.stringify(response?.data?.user))
          navigate('/userprofile')
          setFormData({ name: '', middleName: '', lastName: '', dob: '', motherName: '', houseNo: '', street: '', city: '', district: '', pincode: '', 
            state: '', poaCategory: '', poaDetails: '', mobile: '', telephone: '', email: '', poiCategory: '', idNumber: '' }

          )
        }
        else{
          toast.warning("something went wrong")
        }
       }catch(err){
        console.log(err)
        toast.error("Registration failed")
       }     
        }
        
       
  }

    useEffect(()=>{
   getProfile()
},[])


const getProfile = async () => {
  try {
    const user = JSON.parse(sessionStorage.getItem("user"));

    console.log("User:", user);

    if (user?._id) {
      const response = await getUserProfileApi(user._id);

      console.log("Profile Response:", response);

      if (response.status === 200) {
        setFormData(response.data);
      }
    }
  } catch (err) {
    console.log(err);
  }
};

  return (
    <>
    <Header/>
    <div className='flex justify-center items-center py-10 container mx-auto px-4'>
      <div className='w-full lg:w-10/12 xl:w-9/12 glass-panel p-6 md:p-10'>

        <h1 className='text-center text-4xl font-bold mb-8'>Register <span className='text-gradient'>Form</span></h1>
        
        {/* Personal Details */}
        <div className='mb-6 mt-4 rounded-lg bg-black/40'>
          <h5 className='text-color-accent-cyan border-b border-white/10 p-4 font-bold text-lg'>1. Personal Details</h5>
        </div>

        <div className='w-full space-y-6'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>Name:</label>
              <input type="text" name='name'   value={formData.name} onChange={(e)=>{setFormData({...formData,name:e.target.value})}} className='form-control-glass' />
            </div>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>Middle Name:</label>
              <input type="text"   value={formData.middleName} onChange={(e)=>{setFormData({...formData,middleName:e.target.value})}} className='form-control-glass' />
            </div>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>Last Name:</label>
              <input type="text"   value={formData.lastName} onChange={(e)=>{setFormData({...formData,lastName:e.target.value})}} className='form-control-glass' />
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>DOB:</label>
              <input type="date"   value={formData.dob} onChange={(e)=>{setFormData({...formData,dob:e.target.value})}} className='form-control-glass custom-date-picker' />
            </div>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>Mother's Name:</label>
              <input type="text"  value={formData.motherName}  onChange={(e)=>{setFormData({...formData,motherName:e.target.value})}} className='form-control-glass' />
            </div>
          </div>

          {/* <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>Close Relative:</label>
              <input type="text"  className='form-control-glass' />
            </div>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>Spouse Name:</label>
              <input type="text"  className='form-control-glass' />
            </div>
          </div> */}
        </div>

        {/* Address for LPG Connection */}
        <div className='mb-6 mt-10 rounded-lg bg-black/40'>
          <h5 className='text-color-accent-cyan border-b border-white/10 p-4 font-bold text-lg'>2. Address for LPG Connection</h5>
        </div>

        <div className='w-full space-y-6'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>House No / Building Name:</label>
              <input type="text"   value={formData.houseNo} onChange={(e)=>{setFormData({...formData,houseNo:e.target.value})}} className='form-control-glass' />
            </div>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>Street / Area:</label>
              <input type="text"   value={formData.street} onChange={(e)=>{setFormData({...formData,street:e.target.value})}} className='form-control-glass' />
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>City:</label>
              <input type="text"   value={formData.city} onChange={(e)=>{setFormData({...formData,city:e.target.value})}} className='form-control-glass' />
            </div>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>District:</label>
              <input type="text"   value={formData.district} onChange={(e)=>{setFormData({...formData,district:e.target.value})}} className='form-control-glass' />
            </div>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>Pincode:</label>
              <input type="text"   value={formData.pincode} onChange={(e)=>{setFormData({...formData,pincode:e.target.value})}}className='form-control-glass' />
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>State:</label>
               <select className='form-control-glass appearance-none'   value={formData.state} onChange={(e)=>{setFormData({...formData,state:e.target.value})}}>
                  {State.map((item, index) => (
                      <option key={index} value={item} style={{color: 'black'}}>{item}</option>
                  ))}
               </select>
            </div>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>PoA Category:</label>
               <select className='form-control-glass appearance-none'   value={formData.poaCategory} onChange={(e)=>{setFormData({...formData,poaCategory:e.target.value})}}>
                  {POA.map((item, index) => (
                      <option key={index} value={item} style={{color: 'black'}}>{item}</option>
                  ))}
               </select>
            </div>
          </div>

          <div className='grid grid-cols-1 gap-6'>
            <div className='w-full'>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>PoA Details:</label>
              <input type="text"  className='form-control-glass'   value={formData.poaDetails} onChange={(e)=>{setFormData({...formData,poaDetails:e.target.value})}} />
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>Mob/Whatsapp Number:</label>
              <input type="text"   value={formData.mobile} onChange={(e)=>{setFormData({...formData,mobile:e.target.value})}} className='form-control-glass' />
            </div>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>Telephone:</label>
              <input type="text"   value={formData.telephone}  className='form-control-glass' onChange={(e)=>{setFormData({...formData,telephone:e.target.value})}} />
            </div>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>Email:</label>
              <input type="email"   value={formData.email}  className='form-control-glass' onChange={(e)=>{setFormData({...formData,email:e.target.value})}} />
            </div>
          </div>
        </div>

        {/* other Relavant proof */}
        <div className='mb-6 mt-10 rounded-lg bg-black/40'>
          <h5 className='text-color-accent-cyan border-b border-white/10 p-4 font-bold text-lg'>3. Other relevant proof</h5>
        </div>
        
        <div className='w-full space-y-6 mb-8'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>POI category:</label>
               <select className='form-control-glass appearance-none'   value={formData.poiCategory} onChange={(e)=>{setFormData({...formData,poiCategory:e.target.value})}}>
                  {POA.map((item, index) => (
                      <option key={index} value={item} style={{color: 'black'}}>{item}</option>
                  ))}
               </select>
            </div>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>ID number:</label>
              <input type="text"  className='form-control-glass'   value={formData.idNumber} onChange={(e)=>{setFormData({...formData,idNumber:e.target.value})}}/>
            </div>
          </div>
        </div>

        <div className='mt-8 flex justify-end'>
          <button className='btn-premium w-full md:w-auto px-12' onClick={handleRegister}>Register</button>
        </div>
       
      </div>
    </div>
    <Footer/>
     </>
  )
}

export default Register

// // import React,{ useState } from 'react'

// import Header from '../Componets/Header'
// import Footer from '../Componets/Footer'

// function Register() {

//    const State = [
//         "Kerala",
//         "ThamilNadu",
//         "karnataka",
//         "Thelungana",
//         "Andrapradesh",
//        ]

//   const POA =[
//     "passport",
//     "VoterID",
//     "Licence",
//     "AdharCard",
//     "PAN card"
//   ]

//  const [formData, setFormData] = useState({
//   name: "",
//   middleName: "",
//   lastName: "",
//   dob: "",
//   motherName: "",
//   houseNo: "",
//   street: "",
//   city: "",
//   district: "",
//   pincode: "",
//   state: "",
//   poaCategory: "",
//   poaDetails: "",
//   mobile: "",
//   telephone: "",
//   email: "",
//   poiCategory: "",
//   idNumber: ""
//  });

//   const handleRegister=(e)=>{
//    e.preventDefault()
//    console.log(formData)
//   }

//   return (
//     <>
//     <Header/>

//     <div className='flex justify-center items-center py-10 container mx-auto px-4'>
//       <div className='w-full lg:w-10/12 xl:w-9/12 glass-panel p-6 md:p-10'>

//         <h1 className='text-center text-4xl font-bold mb-8'>
//           Register <span className='text-gradient'>Form</span>
//         </h1>

//         {/* FORM START */}
//         <form onSubmit={handleRegister}>

//         {/* Personal Details */}
//         <div className='mb-6 mt-4 rounded-lg bg-black/40'>
//           <h5 className='text-color-accent-cyan border-b border-white/10 p-4 font-bold text-lg'>
//             1. Personal Details
//           </h5>
//         </div>

//         <div className='w-full space-y-6'>

//           <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 Name:
//               </label>

//               <input
//                 type="text"
//                 value={formData.name}
//                 onChange={(e)=>{
//                   setFormData({...formData,name:e.target.value})
//                 }}
//                 className='form-control-glass'
//               />
//             </div>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 Middle Name:
//               </label>

//               <input
//                 type="text"
//                 value={formData.middleName}
//                 onChange={(e)=>{
//                   setFormData({...formData,middleName:e.target.value})
//                 }}
//                 className='form-control-glass'
//               />
//             </div>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 Last Name:
//               </label>

//               <input
//                 type="text"
//                 value={formData.lastName}
//                 onChange={(e)=>{
//                   setFormData({...formData,lastName:e.target.value})
//                 }}
//                 className='form-control-glass'
//               />
//             </div>

//           </div>

//           <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 DOB:
//               </label>

//               <input
//                 type="date"
//                 value={formData.dob}
//                 onChange={(e)=>{
//                   setFormData({...formData,dob:e.target.value})
//                 }}
//                 className='form-control-glass custom-date-picker'
//               />
//             </div>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 Mother's Name:
//               </label>

//               <input
//                 type="text"
//                 value={formData.motherName}
//                 onChange={(e)=>{
//                   setFormData({...formData,motherName:e.target.value})
//                 }}
//                 className='form-control-glass'
//               />
//             </div>

//           </div>
//         </div>

//         {/* Address for LPG Connection */}
//         <div className='mb-6 mt-10 rounded-lg bg-black/40'>
//           <h5 className='text-color-accent-cyan border-b border-white/10 p-4 font-bold text-lg'>
//             2. Address for LPG Connection
//           </h5>
//         </div>

//         <div className='w-full space-y-6'>

//           <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 House No / Building Name:
//               </label>

//               <input
//                 type="text"
//                 value={formData.houseNo}
//                 onChange={(e)=>{
//                   setFormData({...formData,houseNo:e.target.value})
//                 }}
//                 className='form-control-glass'
//               />
//             </div>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 Street / Area:
//               </label>

//               <input
//                 type="text"
//                 value={formData.street}
//                 onChange={(e)=>{
//                   setFormData({...formData,street:e.target.value})
//                 }}
//                 className='form-control-glass'
//               />
//             </div>

//           </div>

//           <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 City:
//               </label>

//               <input
//                 type="text"
//                 value={formData.city}
//                 onChange={(e)=>{
//                   setFormData({...formData,city:e.target.value})
//                 }}
//                 className='form-control-glass'
//               />
//             </div>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 District:
//               </label>

//               <input
//                 type="text"
//                 value={formData.district}
//                 onChange={(e)=>{
//                   setFormData({...formData,district:e.target.value})
//                 }}
//                 className='form-control-glass'
//               />
//             </div>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 Pincode:
//               </label>

//               <input
//                 type="text"
//                 value={formData.pincode}
//                 onChange={(e)=>{
//                   setFormData({...formData,pincode:e.target.value})
//                 }}
//                 className='form-control-glass'
//               />
//             </div>

//           </div>

//           <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 State:
//               </label>

//               <select
//                 className='form-control-glass appearance-none'
//                 value={formData.state}
//                 onChange={(e)=>{
//                   setFormData({...formData,state:e.target.value})
//                 }}
//               >

//                 <option value="">Select State</option>

//                 {State.map((item, index) => (
//                   <option
//                     key={index}
//                     value={item}
//                     style={{color: 'black'}}
//                   >
//                     {item}
//                   </option>
//                 ))}

//               </select>
//             </div>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 PoA Category:
//               </label>

//               <select
//                 className='form-control-glass appearance-none'
//                 value={formData.poaCategory}
//                 onChange={(e)=>{
//                   setFormData({...formData,poaCategory:e.target.value})
//                 }}
//               >

//                 <option value="">Select POA</option>

//                 {POA.map((item, index) => (
//                   <option
//                     key={index}
//                     value={item}
//                     style={{color: 'black'}}
//                   >
//                     {item}
//                   </option>
//                 ))}

//               </select>
//             </div>

//           </div>

//           <div className='grid grid-cols-1 gap-6'>

//             <div className='w-full'>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 PoA Details:
//               </label>

//               <input
//                 type="text"
//                 className='form-control-glass'
//                 value={formData.poaDetails}
//                 onChange={(e)=>{
//                   setFormData({...formData,poaDetails:e.target.value})
//                 }}
//               />
//             </div>

//           </div>

//           <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 Mob/Whatsapp Number:
//               </label>

//               <input
//                 type="text"
//                 value={formData.mobile}
//                 onChange={(e)=>{
//                   setFormData({...formData,mobile:e.target.value})
//                 }}
//                 className='form-control-glass'
//               />
//             </div>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 Telephone:
//               </label>

//               <input
//                 type="text"
//                 value={formData.telephone}
//                 className='form-control-glass'
//                 onChange={(e)=>{
//                   setFormData({...formData,telephone:e.target.value})
//                 }}
//               />
//             </div>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 Email:
//               </label>

//               <input
//                 type="email"
//                 value={formData.email}
//                 className='form-control-glass'
//                 onChange={(e)=>{
//                   setFormData({...formData,email:e.target.value})
//                 }}
//               />
//             </div>

//           </div>

//         </div>

//         {/* other Relavant proof */}
//         <div className='mb-6 mt-10 rounded-lg bg-black/40'>
//           <h5 className='text-color-accent-cyan border-b border-white/10 p-4 font-bold text-lg'>
//             3. Other relevant proof
//           </h5>
//         </div>

//         <div className='w-full space-y-6 mb-8'>

//           <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 POI category:
//               </label>

//               <select
//                 className='form-control-glass appearance-none'
//                 value={formData.poiCategory}
//                 onChange={(e)=>{
//                   setFormData({...formData,poiCategory:e.target.value})
//                 }}
//               >

//                 <option value="">Select POI</option>

//                 {POA.map((item, index) => (
//                   <option
//                     key={index}
//                     value={item}
//                     style={{color: 'black'}}
//                   >
//                     {item}
//                   </option>
//                 ))}

//               </select>
//             </div>

//             <div>
//               <label className='block text-text-muted text-xs uppercase font-bold mb-2'>
//                 ID number:
//               </label>

//               <input
//                 type="text"
//                 className='form-control-glass'
//                 value={formData.idNumber}
//                 onChange={(e)=>{
//                   setFormData({...formData,idNumber:e.target.value})
//                 }}
//               />
//             </div>

//           </div>

//         </div>

//         <div className='mt-8 flex justify-end'>
//           <button
//             type="submit"
//             className='btn-premium w-full md:w-auto px-12'
//           >
//             Register
//           </button>
//         </div>

//         </form>
//         {/* FORM END */}

//       </div>
//     </div>

//     <Footer/>
//     </>
//   )
// }

// export default Register

 