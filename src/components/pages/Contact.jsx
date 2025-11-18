import React, { useRef } from 'react'
import { MdOutlineLocalPhone } from "react-icons/md";
import { CiMail } from "react-icons/ci";
import { FaRegClock } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

const Contact = () => {
  const nameRef = useRef()
  const emailRef = useRef()
  const subjectRef = useRef()
  const messageRef = useRef()


  const handleForm = (e) => {
    e.preventDefault();


    console.log('Name:', nameRef.current.value);
    console.log('Email:', emailRef.current.value);
    console.log('Subject:', subjectRef.current.value);
    console.log('Message:', messageRef.current.value);


    //for clear
    nameRef.current.value = '';
    emailRef.current.value = '';
    subjectRef.current.value = '';
    messageRef.current.value = '';
  }
  return (
    <>
      <section>
        <div className="contact-container">
          <div className="container mx-3">
            <div data-aos="zoom-in" className="contact-heading-box mt-16 lg:mt-28  lg:pt-20 pt-16">
              <h3 className='font-bold text-4xl text-center'>Contact Us</h3>
              <p className='text-center mx-2 py-5 text-lg text-gray-600 dark:text-white'>We'd love to hear from you. Please fill out this form or use our contact information below. </p>
            </div>
            <div className="contact-address-section flex flex-col md:flex-row gap-9 lg:gap-7    my-10 lg:mx-48 mx-4 ">
              <div  data-aos="zoom-in" className='bg-[#f1f2f3] dark:bg-[#374151] w-full lg:w-72 rounded-md pb-10'>
                <div className='flex justify-center mt-10'>
                  <div className='w-12 h-12 rounded-full bg-white dark:text-gray-800 flex justify-center'>
                    <MdOutlineLocalPhone className='text-2xl mt-3' />
                  </div>

                </div>
                <h5 className='font-bold text-center py-4'>Phone</h5>
                <p className='text-center'>+9899080892</p>
              </div>
              <div  data-aos="zoom-in" className='bg-[#f1f2f3] w-full dark:bg-[#374151] lg:w-72 rounded-md pb-10'>
                <div className='flex justify-center mt-10'>
                  <div className='w-12 h-12 rounded-full  dark:text-gray-800 bg-white flex justify-center'>
                    <CiMail className='text-2xl mt-3' />
                  </div>

                </div>
                <h5 className='font-bold text-center py-4'>Email</h5>
                <p className='text-center'>adarsh721722@gmail.com</p>
              </div>
              <div  data-aos="zoom-in" className='bg-[#f1f2f3] dark:bg-[#374151] w-full lg:w-72 rounded-md pb-10'>
                <div className='flex justify-center mt-10'>
                  <div className='w-12 h-12 rounded-full  dark:text-gray-800 bg-white flex justify-center'>
                    <FaRegClock className='text-2xl mt-3' />
                  </div>

                </div>
                <h5 className='font-bold text-center py-4'>Working Hours</h5>
                <p className='text-center'>Mon - Fri: 9AM - 6PM</p>
              </div>
            </div>
            {/**---message-section */}
            <div className="msg-container flex flex-col md:flex-row gap-7 lg:mx-48 mx-4 ">
              <div  data-aos="zoom-in" className='contact-form my-10 lg:w-[50%] w-full'>
                <h3 className='text-2xl font-bold'>Send us a Message</h3>
                <form onSubmit={handleForm} >
                  <fieldset className="fieldset my-3">
                    <legend className="fieldset-legend text-sm dark:text-white">Your Name</legend>
                    <input
                      type="text"
                      className="input w-full h-12 dark:bg-[#273344]"
                      required
                      ref={nameRef}
                    />
                  </fieldset>
                  <fieldset className="fieldset my-5">
                    <legend className="fieldset-legend text-sm  dark:text-white">Your Email</legend>
                    <input
                      type="email"
                      className="input w-full h-12 dark:bg-[#273344]"
                      required
                      ref={emailRef}
                    />
                  </fieldset>
                  <fieldset className="fieldset my-5">
                    <legend className="fieldset-legend text-sm  dark:text-white">Subject</legend>
                    <input
                      type="text"
                      className="input w-full h-12 dark:bg-[#273344]"
                      required
                      ref={subjectRef}
                    />
                  </fieldset>
                  <fieldset className="fieldset my-5">
                    <legend className="fieldset-legend text-sm  dark:text-white">Message</legend>
                    <textarea
                      className="textarea w-full h-36 dark:bg-[#273344]"
                      required
                      ref={messageRef}
                    ></textarea>
                  </fieldset>
                  <button
                    className='bg-black text-white w-full py-5 rounded-md'
                    type='submit'
                  >Send Message</button>
                </form>
              </div>
              {/**---google-map */}
              <div  data-aos="zoom-in" className='lg:w-[50%] w-full lg:my-10 my-7'>
                <h3 className='text-2xl font-bold'>Our Location</h3>
                <div className="w-full h-[400px] mt-8">
                  <iframe
                    title="map"
                    className='rounded-lg'
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.745474844834!2d77.2090213148945!3d28.61393998242552!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd4a5e5f1b1d%3A0x6b1b3b29e8b4b44c!2sIndia%20Gate!5e0!3m2!1sen!2sin!4v1702345678901"
                  ></iframe>
                </div>
                <div className="address-container">
                  <div className="location flex items-center gap-4 mt-10">
                    <FaLocationDot />
                    <h5 className='font-semibold'>Store Address</h5>

                  </div>
                  <p className='w-40 leading-5 my-5 text-sm text-gray-600 dark:text-white'>Sector Khambal, Part 1
                    Mirpur, Azad Kashmir
                    Pakistan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact 