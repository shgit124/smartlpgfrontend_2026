import React from 'react'
import Header from '../Componets/Header'
import Footer from '../Componets/Footer'

function Contact() {

  return (
    <>
    <Header/>
    <div className='container mx-auto px-4 py-12'>
      <div className='flex justify-center mt-12'>
        <div className='w-full lg:w-8/12'>
          <div className='glass-panel p-8 md:p-12 text-center'>
            <h1 className='text-4xl md:text-5xl font-bold mb-4'>Contact <span className='text-gradient'>Us</span></h1>
            <p className='text-xl text-text-muted mb-12'>We are here to assist you with your travel needs.</p>
            
            <div className='grid grid-cols-1 md:grid-cols-2 gap-8 text-left'>
              <div className='w-full'>
                <div className='p-6 rounded-xl bg-white/5 border border-white/10 h-full'>
                  <h4 className='font-bold text-white text-xl mb-4'>Territory Office</h4>
                  <p className='text-text-muted mb-0' style={{lineHeight: '1.6'}}>
                    Kerala LPG Territory Bharat Petroleum Corporation Ltd,<br/>
                    New Office Block, A & K Installation,<br/>
                    Sewree-Fort Road, Sewree (East),<br/>
                    Mumbai - 400015.
                  </p>
                </div>
              </div>
              <div className='w-full'>
                <div className='p-6 rounded-xl bg-white/5 border border-white/10 h-full'>
                  <h4 className='font-bold text-white text-xl mb-4'>Get In Touch</h4>
                  <div className='mb-6'>
                    <small className='text-xs tracking-wider uppercase text-text-muted font-bold block mb-1'>Telephone</small>
                    <p className='text-lg mb-0 text-white'>+91-22-25546434</p>
                  </div>
                  <div>
                    <small className='text-xs tracking-wider uppercase text-text-muted font-bold block mb-1'>Email</small>
                    <p className='text-lg mb-0 text-gradient font-medium'>smartLpg@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
    <Footer/>
    </>
    
  )
}

export default Contact