import React from 'react' // eslint-disable-line no-unused-vars
import icon01 from '../assets/images/icon01.png'
import icon02 from '../assets/images/icon02.png'
import icon03 from '../assets/images/icon03.png'
// interim placeholder image (reusing the hero image) until a real photo is supplied for this section
import featureImg from '../assets/images/hero-img01.png'

import { Link } from 'react-router-dom'
import { BsArrowRight } from 'react-icons/bs'
import ScrollReveal from '../components/ScrollReveal'
import CinematicHero from '../components/Hero/CinematicHero'
import TwoSystemsSection from '../components/TwoSystems/TwoSystemsSection'
import About from '../components/About/About'
import ServiceList from '../components/Services/ServiceList'
import DoctorList from '../components/Doctors/DoctorList'
// interim placeholder image (reusing the hero image) until a real photo is supplied for this section
import faqImg from '../assets/images/hero-img01.png'
import FaqList from '../components/Faq/FaqList'

const Home = () => {
  return <>
    <CinematicHero />





    {/* hero end */}

    <TwoSystemsSection />

    <section>
      <div className="container">
        <div className="lg:w-[470px] mx-auto">
          <h2 className='heading text-center'>

            Integrated Healthcare in RT Nagar, Bengaluru
          </h2>
          <p className='text_para text-center'> 
          Sheer Health combines conventional medical assessment with a personalised, holistic approach informed by lifestyle, functional health and Traditional Chinese Medicine (TCM).</p>
        </div>

        <div className="grid grid-cols-1 md:grod-cols-2  lg:grid-cols-3 gap-5 lg:gap-[30px] mt-[30px] lg:mt-[55px]">
          <ScrollReveal className="py-[30px] px-5" delay={0}>
            <div className="flex items-center justify-center">
              <img src={icon01} alt='' />
            </div>

            <div className="mt-[30px]">
              <h2 className='text-[26px] leading-9 text-headingColor font-[700] text-center'>
                Find a Doctor</h2>
              <p className='text-[16px] leading-7 text-headingColor font-[400] mt-4 text-center'>

              Meet the Sheer Health co-founders and explore their internal medicine training and clinical research.
              </p>
              <Link to='/OurDoctors' className='w-[44px] h-[44px] rounded-full border border-solid border-[#181A1E]  mt-30px] mx-auto flex items-center
               justify-center group hover:bg-primaryColor hover:border-none'>
                <BsArrowRight className='group-hover:text-white w-6 h-5' />
              </Link>
            </div>

          </ScrollReveal>
          <ScrollReveal className="py-[30px] px-5" delay={150}>
            <div className="flex items-center justify-center">
              <img src={icon02} alt='' />
            </div>

            <div className="mt-[30px]">
              <h2 className='text-[26px] leading-9 text-headingColor font-[700] text-center'>
                Find a Location</h2>
              <p className='text-[16px] leading-7 text-headingColor font-[400] mt-4 text-center'>
              Visit our clinic in RT Nagar, Bengaluru, near Hebbal, North Bangalore.
              </p>
              <Link to='/Location' className='w-[44px] h-[44px] rounded-full border border-solid border-[#181A1E]  mt-30px] mx-auto flex items-center
               justify-center group hover:bg-primaryColor hover:border-none'>
                <BsArrowRight className='group-hover:text-white w-6 h-5' />
              </Link>
            </div>

          </ScrollReveal>
          <ScrollReveal className="py-[30px] px-5" delay={300}>
            <div className="flex items-center justify-center">
              <img src={icon03} alt='' />
            </div>

            <div className="mt-[30px]">
              <h2 className='text-[26px] leading-9 text-headingColor font-[700] text-center'>
                Book An Appointment</h2>
              <p className='text-[16px] leading-7 text-headingColor font-[400] mt-4 text-center'>
              Contact Sheer Health to arrange an integrated health consultation.
              </p>
              <Link to='/Appoinment' className='w-[44px] h-[44px] rounded-full border border-solid border-[#181A1E]  mt-30px] mx-auto flex items-center
               justify-center group hover:bg-primaryColor hover:border-none'>
                <BsArrowRight className='group-hover:text-white w-6 h-5' />
              </Link>
            </div>

          </ScrollReveal>
        </div>
      </div>

    </section>
    {/** about section */}

    <About />

    {/** about end */}

    {/**services section */}
    <section id="services">
      <div className="container">
        <div className="xl:w-[470px] mx-auto">
          <h2 className='heading text-center'>Our Medical Services</h2>
          <p className='text_para text-center'> Explore internal medicine consultations, acupuncture, rehabilitation, preventive care and lifestyle-focused health services.</p>
        </div>
        <ServiceList />
      </div>
    </section>
    {/**services end */}

    {/** Appointment section */}
    <section>
      <div className="container">
        <div className="flex items-center justify-between flex-col lg:flex-row gap-8">
          <div className="max-w-xl xl:w-[670px]">
            <h2 className="heading">Arrange a consultation at Sheer Health</h2>
            <p className="text_para">
              Request an appointment at our RT Nagar clinic in Bengaluru to discuss your health concerns and care options.
            </p>
            <Link to="/Appoinment" className="btn-primary inline-flex items-center mt-[20px]">
              Request an appointment
            </Link>
          </div>
          <div className="relative z-10 xl:w-[770px] flex justify-center lg:justify-end">
            <img src={featureImg} className="w-full lg:w-3/4" alt="Illustration of the Sheer Health co-founders discussing patient care" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
    {/**FEATURE END */}

    {/**doctors section */}

    <section>
      <div className="container">
      <div className="lg:w-[470px] mx-auto">
          <h2 className='heading text-center'>

            Our Medical Co-founders
          </h2>
          <p className='text_para text-center'> 
          Meet Dr. Shi Meiyan (MBBS, MD Internal Medicine, PhD Oncology) and Dr. Mohammed Furkaan (MBBS, MD Internal Medicine).</p>
        </div>
        <DoctorList/>

      </div>
    </section>
   
   {/**faq section */}

   <section>
    <div className="container">
      <div className="flex justify-between gap-[50px] lg:gap-0">
        <div className="w-1/2 hidden md:block self-start sticky top-[100px]">
          <img src={faqImg} alt="" />
        </div>
        <div className="w-full md:w-1/2">
          <h2 className="heading">
            FAQ
          </h2>
          <FaqList/>
        </div>
      </div>
    </div>
   </section>
      {/**faq end */}



  </>
}

export default Home