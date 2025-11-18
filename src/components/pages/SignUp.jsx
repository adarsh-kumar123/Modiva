import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import google from '../../assets/images/google.png'
import facebook from '../../assets/images/facebook.png'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
const SignUp = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
const navigate=useNavigate()
  const handleForm = (e) => {
    e.preventDefault()
    if (!password || !email) {
      toast.error("Please fill email and password")
      return
    }
    //clear
    setEmail('')
    setPassword('')

    //store data localstorage
    const user={
      email,
      password,
    }

    localStorage.getItem('user',JSON.stringify(user))
     toast.success("Sign in Successfully!")
     navigate('/')

  }
  return (
    <>
      <section>
        <div  className="account-container dark:bg-[#1F2937] bg-[#f4f5f5]">
          <div className="container">
            <div  data-aos="zoom-in" className="account-heading-section lg:mt-28 mt-16">
              <div className="account-content py-16">
                <h3 className='text-3xl font-bold text-center '>Welcome back </h3>
                <p className='text-center py-2'>Sign in to your account to continue</p>
                <div className='flex justify-center'>
                  <form onSubmit={handleForm} className="bg-white dark:bg-[#1F2937] lg:p-9 p-5 my-8 mx-3 lg:rounded-lg shadow-md w-full lg:w-fit lg:mx-auto">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="dark:text-white text-gray-700 text-sm font-semibold">
                        Email Address
                      </label>

                      <div className="flex items-center border rounded px-3 py-2 focus-within:ring-2 focus-within:ring-blue-400">
                        {/* 📧 Email Icon */}
                        <svg
                          className="h-5 w-5 text-gray-500 mr-2"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 16 16"
                        >
                          <path
                            fill="currentColor"
                            d="M2 3a2 2 0 0 0-2 2v6.5A2.5 2.5 0 0 0 2.5 14h11A2.5 2.5 0 0 0 16 11.5V5a2 2 0 0 0-2-2H2Zm0 1h12a1 1 0 0 1 1 1v.217l-6.47 3.882a.75.75 0 0 1-.78 0L1 5.217V5a1 1 0 0 1 1-1Zm13 2.383v5.117a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 1 11.5V6.383l5.91 3.545a1.75 1.75 0 0 0 1.78 0L15 6.383Z"
                          />
                        </svg>

                        <input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e)=>setEmail(e.target.value)}
                          required
                          placeholder="Enter your email"
                          className="w-80 outline-none dark:bg-[#1F2937] text-gray-700 placeholder-gray-400"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2 my-7">
                      <label htmlFor="password" className="dark:text-white text-gray-700 text-sm font-semibold">
                        Password
                      </label>

                      <div className="flex items-center border rounded px-3 py-2 focus-within:ring-2 focus-within:ring-blue-400 ">
                        {/* 📧 Email Icon */}
                        <svg
                          className="h-5 w-5 text-gray-500 mr-2"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 16 16"
                        >
                          <path
                            fill="currentColor"
                            d="M8 1a3 3 0 0 0-3 3v3H4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2h-1V4a3 3 0 0 0-3-3Zm-2 6V4a2 2 0 1 1 4 0v3H6Zm6 1a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h8Z"
                          />
                        </svg>

                        <input
                          id="email"
                          type="password"
                          required
                          value={password}
                          onChange={(e)=>setPassword(e.target.value)}
                          placeholder="Enter your password"
                          className="w-80 dark:bg-[#1F2937] outline-none text-gray-700 placeholder-gray-400"
                        />
                      </div>
                    </div>
                    <div className="term-conditions flex justify-between items-center">
                      <div className=" flex gap-2">
                        <input type="checkbox" required />
                        <p className='text-sm text-gray-800 dark:text-white'>Remember me</p>
                      </div>
                      <Link to="#" className='text-sm'>Forgot password?</Link>
                    </div>
                    <button type='submit' className='bg-black py-4 w-full my-6 text-white rounded-md font-semibold'>Sign in</button>
                    <div className="line-1"></div>
                    <div className="social-links flex justify-between items-center mt-9">

                      <button className="btn w-[48%]">
                        <img src={google} alt="" className='w-6' />
                        Google
                      </button>
                      <button className="btn w-[49%]">
                        <img src={facebook} alt="" className='w-6' />
                        Facebook
                      </button>
                    </div>

                  </form>
                </div>
                <div className="policy flex justify-center gap-1 ">
                  <p className='text-center text-sm'>Don't have an account?</p>
                  <Link to="/account" className='text-sm font-semibold'>Sign up</Link>
                </div>

              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default SignUp





