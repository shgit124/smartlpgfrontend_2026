
import React, { useState } from 'react';
import Header from '../Componets/Header';
import Footer from '../Componets/Footer';
import commonApi from '../../services/commonApi';
import { signupApi,signinApi,googlesigninApi } from '../../services/allApi';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import {jwtDecode} from 'jwt-decode'





function Home() {

  const [isLogin, setIsLogin] = useState(true);
  const [user,setUser]=useState({
    username:"",email:"",password:""
  })


  const navigate=useNavigate()

  const clicked = (e) => {
    e.preventDefault();
    console.log('submitted');
  };

  const handleRegister=async(e)=>{
    console.log(user)
    const {username,email,password}=user
    if(!username || ! email || ! password){
      toast.info("Enter valid data!!!")
    }
    else {
       const response= await signupApi(user)
         console.log(response)
         if(response.status===200 ){
          // toast.success("signUp successfull")
          toast.success("signup successfull")
           setUser({username:"",email:"",password:""})
          //navigate('/login')
          setIsLogin(true);
         }
         else{
          toast.warning("signup faild!!!!")
         }
    }
  }



  const handleLogin=async (data)=>{
       // console.log(user)
        const {email,password}=user
        if(!email || ! password){
         // res.status(400).json("invaid data")
         toast.info(" Enter valid inputs")
        }
       else{
            const response = await signinApi(user)
            console.log(response)
            const role = response?.data?.role || response?.role
            if(response.status===200){
              sessionStorage.setItem('token',response?.data?.token)
              sessionStorage.setItem('uname',response?.data?.username)
               sessionStorage.setItem(
    "user",
    JSON.stringify({
      username: response.data.username,
      email: response.data.email,
      phone: response.data.phone
    })
  );
              toast.success("signin successfull!!")
              setUser({username:"",email:"",password:""})
              if(response.data?.role=="admin"){
                console.log(response?.data.role)
                 navigate('/Admin-dashboard')
              }
              else{
                navigate('/Userprofile')
              }
            
//                else if (isRegistered) {
//   navigate("/Userprofile"); // Customer dashboard/home page
// } else {
//   navigate("/register"); // Registration form
// }
             
            }
            else{
              toast.error("invalid Email/password")
            }
       }
  }


 

  const handleGoogleLogin= async(credential)=>{
      // console.log(credential)
      const decode_value=jwtDecode(credential?.credential)
      console.log(decode_value)
      const data={username:decode_value?.given_name,email:decode_value?.email,profile:decode_value?.picture}
      console.log(data)
      const response=await googlesigninApi(data)
      console.log(response)
       if(response.status===200){
         sessionStorage.setItem('token',response?.data?.token)
         sessionStorage.setItem('uname',response?.data?.username)
      toast.success("signin succesfull!!")
      navigate('/register')
      }
      else{
        toast.error("signin failed")
      }
  }


  return (
    <>
      <Header />

      <div className='flex flex-col lg:flex-row items-start  mt-6 gap-8'>

        {/* LEFT SIDE */}
          <div className='w-full lg:w-7/12 lg:pr-12 mb-12 lg:mb-0 '>
          <h1 className='text-5xl md:text-6xl font-bold mb-6 mt-5'>
            Smart LPG <span className='text-gradient '>SMART KITCHEN</span>
          </h1>

          <p className='hidden lg:block text-xl text-text-muted mb-12' style={{lineHeight: '1.8'}}>
             Welcome to SmartLpg. Experience the pinnacle of private aviation with unparalleled luxury, convenience, and safety. 
             Whether you're flying for business or leisure, our fleet of state-of-the-art jets is ready to take you anywhere in the world on your schedule. 
             Discover a new standard of air travel where every detail is meticulously crafted for your ultimate comfort.
          
          </p>
        </div>

        {/* RIGHT SIDE */}
           <div className="w-full lg:w-5/12 flex flex-col gap-8">

          {/* LOGIN BOX */}
          <div className="glass-panel p-8 w-full">

            <h2 className="text-2xl font-bold text-center mb-6">
              {isLogin ? "Login" : "Sign Up"}
            </h2>

            <form onSubmit={clicked}>

              {!isLogin && (
                <input type="text"placeholder="Username" onChange={(e)=>{setUser({...user,username:e.target.value})}} className="form-control-glass mb-4 w-full"/>
              )}

              <input type="email" placeholder='email' onChange={(e)=>{setUser({...user,email:e.target.value})}} className="form-control-glass mb-4 w-full" />
              <input type="password" placeholder='password' onChange={(e)=>{setUser({...user,password:e.target.value})}} className="form-control-glass mb-4 w-full" />
               
               {
                isLogin ?
                <>
                 <button className="btn-premium w-full" onClick={handleLogin}>
                {isLogin ? "Login" : "Login"}
              </button>
              <p className='my-5 border-b border-white'></p>
              <GoogleLogin
        onSuccess={credentialResponse => {
       //console.log(credentialResponse);
       handleGoogleLogin(credentialResponse)
       }}
  onError={() => {
    console.log('Login Failed');
   
  }}
  
/>

            
                </>
                :
                <>
                  <button className="btn-premium w-full" onClick={handleRegister}>
                {isLogin ? "signUp" : "Create Account"}
              </button>
                </>
               }
              {/* <button className="btn-premium w-full" onClick={handleRegister}>
                {isLogin ? "Login" : "Create Account"}
              </button> */}

            </form>

            <p className="text-center mt-4 text-sm">
              {isLogin ? "New user?" : "Already have an account?"}
              <span
                onClick={() => setIsLogin(!isLogin)} 
                className="text-blue-400 cursor-pointer ml-2"
              >
                {isLogin ? "Register here" : "Login here"}
              </span> 
             </p> 
               {/* <button className="btn-premium w-full" onClick={isLogin ? handleLogin : handleRegister}>
              {isLogin ? "Login" : "Create Account"}
             </button> */}
        
             
            {/* */}

          </div>

          {/* LPG BOX */}
          {/* <div className="glass-panel p-6">
            <h1 className='text-center text-2xl'>Explore LPG</h1>
          </div> */}

        </div>
      </div>

      {/* how it is work */}

{/* HOW IT WORKS SECTION */}
<section className="py-20 px-5 bg-gray-50">
  <div className="max-w-7xl mx-auto">

    <h2 className="text-center text-5xl font-bold mb-4">
      How Smart LPG Works
    </h2>

    <p className="text-center text-gray-600 text-xl mb-16">
      Get your LPG connection in three simple steps
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

      {/* Step 1 */}
      <div className="text-center">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="Register"
          className="w-40 mx-auto mb-6"
        />

        <h4 className="text-2xl font-bold text-gray-600 mb-2">
          Step 1
        </h4>

        <h3 className="text-3xl font-semibold mb-3">
          Register
        </h3>

        <p className="text-gray-500 text-lg">
          Create your account and fill the LPG connection application form.
        </p>
      </div>

      {/* Step 2 */}
      <div className="text-center">
        <img
          src="https://cdn-icons-png.flaticon.com/512/3064/3064197.png"
          alt="Verification"
          className="w-40 mx-auto mb-6"
        />

        <h4 className="text-2xl font-bold text-gray-600 mb-2">
          Step 2
        </h4>

        <h3 className="text-3xl font-semibold mb-3">
          Document Verification
        </h3>

        <p className="text-gray-500 text-lg">
          Submit identity and address proof for verification by the admin.
        </p>
      </div>

      {/* Step 3 */}
      <div className="text-center">
        <img
          src="https://cdn-icons-png.flaticon.com/512/891/891462.png"
          alt="LPG Delivery"
          className="w-40 mx-auto mb-6"
        />

        <h4 className="text-2xl font-bold text-gray-600 mb-2">
          Step 3
        </h4>

        <h3 className="text-3xl font-semibold mb-3">
          Get Connection
        </h3>

        <p className="text-gray-500 text-lg">
          Once approved, your LPG connection and cylinder will be delivered.
        </p>
      </div>

    </div>

    <div className="text-center mt-16">
      <button
        onClick={() => navigate("/register")}
        className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition"
      >
        Apply Now →
      </button>
    </div>

  </div>
</section>

{/* why choose us */}

{/* WHY CHOOSE SMART LPG */}
<section className="py-20 bg-gray-100 px-5">
  <div className="max-w-7xl mx-auto bg-white shadow-lg rounded-xl p-8 text-center">

    <h2 className="text-center text-black text-5xl font-bold mb-4">
      Why Choose Us?
    </h2>

    <p className="text-center text-gray-600 text-xl mb-16">
      Reliable, Safe and Convenient LPG Services for Every Home
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

      {/* Safe LPG */}
      <div className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-2xl transition">
        <div className="text-5xl mb-4">🛡️</div>
        <h3 className="text-2xl  text-black  font-semibold mb-3">
          Safe & Secure
        </h3>
        <p className="text-gray-600">
          Regular safety checks and verified LPG cylinders ensure maximum safety.
        </p>
      </div>

      {/* Fast Delivery */}
      <div className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-2xl transition">
        <div className="text-5xl mb-4">🚚</div>
        <h3 className="text-2xl  text-black  font-semibold mb-3">
          Fast Delivery
        </h3>
        <p className="text-gray-600">
          Get your LPG cylinders delivered quickly and efficiently at your doorstep.
        </p>
      </div>

      {/* Online Booking */}
      <div className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-2xl transition">
        <div className="text-5xl mb-4">📱</div>
        <h3 className="text-2xl  text-black  font-semibold mb-3">
          Online Booking
        </h3>
        <p className="text-gray-600">
          Book new connections and refill cylinders anytime through our portal.
        </p>
      </div>

      {/* Support */}
      <div className="bg-white shadow-lg rounded-xl p-8 text-center hover:shadow-2xl transition">
        <div className="text-5xl mb-4">☎️</div>
        <h3 className="text-2xl  text-black  font-semibold mb-3">
          24×7 Support
        </h3>
        <p className="text-gray-600">
          Dedicated customer support available round the clock for assistance.
        </p>
      </div>

    </div>

  </div>
</section>


       {/*  image section */}
       <div className='mt-6 py-6'>
       <div className='w-full'>
       <div className='glass-panel overflow-hidden h-[400px]'>
       <img src="https://mir-s3-cdn-cf.behance.net/projects/max_808/261ab1113029269.Y3JvcCwxNDY5LDExNDksODMsMTg5.png" alt="Dream Air Jet" className="w-full h-full object-cover" />
       </div>
         </div>
      </div>

      {/* LPG SECTION */}
     {/* <section className='my-10 px-5 md:px-40'>
  <h1 className='text-center text-2xl'>New Connections</h1>
  <h1 className='text-center text-4xl'>Explore our Smart LPG</h1>

  <div className=" flex flex-cols grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8">

    <div className='p-2 shadow-xl text-center'>
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRf29Vwo3WmT0SFNvaV8ekxqe0er977vhSLg&s"
        className="w-full h-[180px] object-cover cursor-poniter hover:scale-125 transition"
      />
      <h2>3 kg</h2>
    </div>

    <div className='p-2 shadow-xl text-center'>
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd855l4Ns4kTBIZEYxLQBNBf4P-S8RdLuTxg&s"
        className="w-full h-[180px] object-cover cursor-pointer hover:scale-125 transition"
      />
      <h2>9 kg</h2>
    </div>

    <div className='p-2 shadow-xl text-center'>
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpnYE48_mCU71CYoDfY6XsA6JwUr-zyR66Qw&s"
        className="w-full h-[180px] object-cover cursor-pointer hover:scale-125 transition "
      />
      <h2>15 kg</h2>
    </div>

    <div className='p-2 shadow-xl text-center'>
      <img 
        src="https://www.dalycylinder.com/Content/upload/2020269295/202003262347498241773.jpg"
        className="w-full h-[180px] object-cover cursor-pointer hover:scale-125 transition"
      />
      <h2>25 kg</h2>
    </div>

  </div>
</section> */}

{/* LPG CYLINDER TYPES */}
<section className="py-20 px-5 bg-gray-100">
  <div className="max-w-7xl mx-auto">

    <h2 className="text-center text-black text-5xl font-bold mb-4">
      LPG Cylinder Plans
    </h2>

    <p className="text-center text-gray-600 text-xl mb-12">
      Choose the cylinder that suits your home or business needs
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

      {/* Card 1 */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">
        <img
          src="https://www.hitch.zone/public/outerassets/assets/img/Images/LPG.jpeg"
          alt="3kg Cylinder"
          className="w-full h-56 object-cover"
        />

        <div className="p-5">
          <h3 className="text-2xl text-blue-300 font-bold mb-2">
             LPG Cylinder Booking
          </h3>

          <p className="text-gray-500 mb-3">
            Ideal for small families and portable cooking needs.
          </p>

          <div className="space-y-2 text-gray-700">
            <p>🔥 Domestic Use</p>
            <p>👨‍👩‍👧‍👦 1-2 Members</p>
            <p>🚚 Home Delivery</p>
          </div>

          <h4 className=" text-blue-300 text-2xl font-bold mt-4">
            ₹450
          </h4>

          <button className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg hover:bg-green-600">
            Book Now
          </button>
        </div>
      </div>

      {/* Card 2 */}
         <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">
        <img
          src="https://akm-img-a-in.tosshub.com/indiatoday/images/story/202603/ncg-144600235-16x9_0.png?VersionId=Vg.Vs.O3XNkPUZ56ncYzxSi3g3jZwKBz&size=690:388"
          alt="service"
          className="w-full h-56 object-cover"
        />

        <div className="p-5">
          <h3 className="text-2xl text-blue-300 font-bold mb-2">
            service Booking
          </h3>

          <p className="text-gray-500 mb-3">
            Ideal for small families and portable cooking needs.
          </p>

          <div className="space-y-2 text-gray-700">
            <p>🔥 new connections</p>
            <p>👨‍👩‍👧‍👦 Any complinet</p>
            <p>🚚 Home service</p>
          </div>

          <h4 className=" text-blue-300 text-2xl font-bold mt-4">
            free service
          </h4>

          <button className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg hover:bg-green-600">
            Book Now
          </button>
        </div>
      </div>

      {/* Card 3 */}
         <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">
        <img
          src="https://5.imimg.com/data5/SELLER/Default/2025/4/500706184/KG/SE/TJ/188011076/online-delivery-tracking-services.jpg"
          alt="3kg Cylinder"
          className="w-full h-56 object-cover"
        />

        <div className="p-5">
          <h3 className="text-2xl text-blue-300 font-bold mb-2">
           Delivery Tracking
          </h3>

          <p className="text-gray-500 mb-3">
            Ideal for small families and portable cooking needs.
          </p>

          <div className="space-y-2 text-gray-700">
            <p>🔥 you can track Delivery</p>
            <p>👨‍👩‍👧‍👦 know your Dispatch</p>
            <p>🚚 grow with us</p>
          </div>

          <h4 className=" text-blue-300 text-2xl font-bold mt-4">
          find out your Lpg
          </h4>

          <button className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg hover:bg-green-600">
            Book Now
          </button>
        </div>
      </div>
      {/* Card 4 */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">
        <img
          src="https://img.magnific.com/free-photo/latest-news-subscribe-update_53876-120299.jpg"
          alt="3kg Cylinder"
          className="w-full h-56 object-cover"
        />

        <div className="p-5">
          <h3 className="text-2xl text-blue-300 font-bold mb-2">
           get our new updations
          </h3>

          <p className="text-gray-500 mb-3">
            Ideal for small families and portable cooking needs.
          </p>

          <div className="space-y-2 text-gray-700">
            <p>🔥 Latest updation</p>
            <p>👨‍👩‍👧‍👦 stock</p>
            <p>🚚 new offer</p>
          </div>

          <h4 className=" text-blue-300 text-2xl font-bold mt-4">
            get Updated
          </h4>

          <button className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg hover:bg-green-600">
            Book Now
          </button>
        </div>
      </div>

    </div>

    <div className="text-center mt-12">
      <button
        onClick={() => navigate("/register")}
        className="bg-blue-500 text-white px-8 py-3 rounded-lg hover:bg-green-600"
      >
        Explore More
      </button>
    </div>

  </div>
</section>

      <Footer />
    </>
  )
}

export default Home;