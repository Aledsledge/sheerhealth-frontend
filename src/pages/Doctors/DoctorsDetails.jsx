import React from 'react' // eslint-disable-line no-unused-vars
import ServiceList from '../../components/Services/ServiceList'
const DoctorsDetails = () => {
  return (
    <section>
    <div className="container">
      <div className="xl:w-[470px] mx-auto">
        <h1 className='heading text-center '>Integrated Medical Services in RT Nagar, Bengaluru</h1>
        <p className='text_para text-center'> Explore our approach to conventional medical assessment, acupuncture, Traditional Chinese Medicine, lifestyle-focused care and rehabilitation.</p>
      </div>
      <ServiceList />
    </div>
    </section>
  )
  
}

export default DoctorsDetails