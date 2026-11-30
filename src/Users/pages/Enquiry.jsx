import React from 'react'
import Header from '../Componets/Header'
import Footer from '../Componets/Footer'

function Enquiry() {

    const clicked = (e) => {
        e.preventDefault()
        alert("button clicked")
    }
    const nameChanged = (e) => {
        console.log("Name:", e.target.value)
    }
    const mailChanged = (e) => {
        console.log("Email:", e.target.value)
    }
    const addressChanged = (e) => {
        console.log("Address:", e.target.value)
    }
    const phoneChanged = (e) => {
        console.log("Phone:", e.target.value)
    }
    const courceChanged = (e) => {
        console.log("Connection Type:", e.target.value)
    }
    
    const cources = [
        "Ujjwala 3.0 New Connection",
        "Normal Connection",
    ]

    return (
        <>
      <Header/>
        <div className='container mx-auto px-4 py-12 mt-12'>
            <div className='flex justify-center'>
                <div className='w-full lg:w-6/12'>
                    <div className='glass-panel p-8 md:p-10'>
                        <h2 className='text-center text-4xl md:text-5xl font-bold mb-8'>
                            Submit <span className='text-gradient'>Enquiry</span>
                        </h2>
                        <form>
                            <div className='mb-6'>
                                <label className='block text-text-muted text-sm tracking-wider uppercase font-bold mb-2'>Name</label>
                                <input onChange={nameChanged} type="text" placeholder='Your Name' className='form-control-glass' />
                            </div>

                            <div className='mb-6'>
                                <label className='block text-text-muted text-sm tracking-wider uppercase font-bold mb-2'>Email</label>
                                <input onChange={mailChanged} type="email" placeholder='Your Email' className='form-control-glass' />
                            </div>

                            <div className='mb-6'>
                                <label className='block text-text-muted text-sm tracking-wider uppercase font-bold mb-2'>Address</label>
                                <input onChange={addressChanged} type="text" placeholder='Your Address' className='form-control-glass' />
                            </div>

                            <div className='mb-6'>
                                <label className='block text-text-muted text-sm tracking-wider uppercase font-bold mb-2'>Phone</label>
                                <input onChange={phoneChanged} type="tel" placeholder='Your Phone Number' className='form-control-glass' />
                            </div>

                            <div className='mb-8'>
                                <label className='block text-text-muted text-sm tracking-wider uppercase font-bold mb-2'>Select Connection Type</label>
                                <select onChange={courceChanged} className='form-control-glass w-full appearance-none' style={{backgroundColor: 'rgba(18, 24, 38, 0.4)'}}>
                                    <option value="" disabled selected style={{color: 'black'}}>-- Select Option --</option>
                                    {
                                        cources.map((item, index) => (
                                            <option key={index} value={item} style={{color: 'black'}}>{item}</option>
                                        ))
                                    }
                                </select>
                            </div>

                            <div className='mt-8 flex flex-col gap-3'>
                                <button onClick={clicked} className='btn-premium'>Submit Enquiry</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
        <Footer/>
          </>
    )
}

export default Enquiry