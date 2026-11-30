import React from 'react'
import { Link } from 'react-router-dom'
import { FaRegUser } from "react-icons/fa";
import Header from '../../Users/Componets/Header';

function Auth() {
  return (
    <>
    <Header/>
     <div className='w-full min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-4 py-12 relative'>
        {/* Background elements */}
        {/* <div className="absolute top-20 left-10 w-72 h-72 bg-color-accent-cyan/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div> */}

        <h1 className='text-4xl md:text-5xl font-bold text-center mb-8'>
          Easy <span className="text-gradient">GAS</span>
        </h1>
        
        <div className="w-full max-w-md glass-panel p-8 sm:p-10 flex flex-col items-center relative z-10">
          <div className="bg-black/30 p-4 rounded-full mb-6 border border-white/10 shadow-[0_0_15px_rgba(0,255,255,0.2)]">
            <FaRegUser className="text-5xl text-color-accent-cyan" />
          </div>
          
          <h2 className="text-3xl font-bold mb-8">Login <span className="text-gradient">Here</span></h2>
          
          <div className='w-full space-y-5'>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>Username</label>
              <input type="email" className='form-control-glass w-full' placeholder='Enter your username' />
            </div>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>Email Address</label>
              <input type="email" className='form-control-glass w-full' placeholder='Enter your email' />
            </div>
            <div>
              <label className='block text-text-muted text-xs uppercase font-bold mb-2'>Password</label>
              <input type="password" className='form-control-glass w-full' placeholder='Enter your password' />
            </div>
            
            <div className='flex justify-between items-center text-sm mt-2'>
              <span className='text-text-muted text-xs'>Never share your password</span>
              <a href="#" className='text-color-accent-cyan hover:text-white transition-colors'>Forgot password?</a>
            </div>

            <button className='btn-premium w-full mt-6 py-3 shadow-[0_0_15px_rgba(0,255,255,0.3)]'>Login</button>
          </div>
          
          {/* <div className="mt-8 pt-6 border-t border-white/10 w-full text-center">
            <p className='text-text-muted'>Are you a new user? <Link to={'/register'} className="text-color-accent-cyan hover:text-white font-bold ml-1 transition-colors">Register here</Link></p>
          </div> */}
        </div>
     </div>
    </>
   
  )
}

export default Auth