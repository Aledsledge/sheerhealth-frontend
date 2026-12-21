import React from 'react'
import DoctorList from '../components/Doctors/DoctorList'

const OurDoctors = () => {
  return (
    <section>
      <div className="container">
      <div className="lg:w-[470px] mx-auto">
          <h1 className='heading text-center'>

            Meet the Sheer Health Co-founders
          </h1>
          <p className='text_para text-center'> Sheer Health was founded by two doctors trained in internal medicine. Our integrated approach in RT Nagar, Bengaluru combines conventional medical assessment, lifestyle and functional health with Traditional Chinese Medicine (TCM).</p>
        </div>
        <DoctorList/>

      </div>
    </section>
  )
}

export default OurDoctors