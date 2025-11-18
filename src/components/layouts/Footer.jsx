import  { useRef } from 'react';
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link } from 'react-router-dom';
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { toast } from 'react-toastify';

const Footer = () => {
    const emailRef = useRef();

    const handleForm = (e) => {
        e.preventDefault();
        const email = emailRef.current.value;
        emailRef.current.value = '';
        toast.success("Thanks for subscribing!")
    };

    return (
        <footer className="bg-[#111827] mt-20 lg:mt-32">
            
            {/* Newsletter Banner */}
            <div className="relative bg-[url('/footerBanner.jpg')] bg-cover h-[470px] md:h-[320px] lg:h-[370px]">
                <div className="gradent h-full flex flex-col justify-center">
                    <div className="container mx-auto px-4">
                        <div className="text-center">
                            <h3  data-aos="fade-up"
     data-aos-anchor-placement="center-bottom"  className="text-white font-bold text-4xl">
                                Subscribe to Our Newsletter
                            </h3>
                            <p  data-aos="fade-up"
     data-aos-anchor-placement="center-bottom"  className="text-white mt-6 leading-7">
                                Subscribe and get 10% off your first purchase, plus stay updated
                                with our latest collections and exclusive offers.
                            </p>
                        </div>
                        <div  data-aos="fade-up"
     data-aos-anchor-placement="center-bottom"  className="flex justify-center mt-6">
                            <form
                                onSubmit={handleForm}
                                className="flex flex-col md:flex-row gap-3 w-full max-w-xl"
                            >
                                <input
                                    type="email"
                                    placeholder="Enter Your Email"
                                    ref={emailRef}
                                    required
                                    autoComplete="off"
                                    className="w-full dark:text-black py-4 px-4 md:px-6 rounded-md outline-none text-center"
                                />
                                <button
                                    type="submit"
                                    className="w-full md:w-auto py-4 px-6 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                                >
                                    Subscribe
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className='mx-3'>
                <div className="container gap-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-6 lg:gap-6 py-10 ">
                    {/* About Section */}
                    <div  data-aos="fade-up"
     data-aos-anchor-placement="center-bottom" >
                        <h3 className="text-white font-semibold text-lg py-2">
                            Modiva E-Commerce
                        </h3>
                        <div className="line "></div>
                        <p className="text-white text-sm mt-6">
                            Modiva is a modern e-commerce platform offering a wide range of quality products,
                            from fashion for men and women to electronics, home & lifestyle, and more.
                            We aim to provide a seamless shopping experience with reliable delivery and trusted service.
                        </p>
                        {/*--Social_Links--*/}

                        <div className="links flex items-center gap-4 my-4">
                            <div className="icon-box flex items-center justify-center  bg-gray-800 w-[40px] h-[40px] rounded-full   hover:shadow-lg hover:shadow-slate-500 transition-all duration-300">
                                <FaFacebookF className="text-white text-xl" />
                            </div>
                            <div className="icon-box flex items-center justify-center bg-gray-800 w-[40px] h-[40px] rounded-full hover:shadow-lg hover:shadow-slate-500 transition-all duration-300">
                                <FaTwitter className='text-white text-xl' />
                            </div>
                            <div className="icon-box flex items-center justify-center bg-gray-800 w-[40px] h-[40px] rounded-full hover:shadow-lg hover:shadow-slate-500 transition-all duration-300">
                                <FaInstagram className='text-white text-xl' />
                            </div>
                            <div className="icon-box flex items-center justify-center bg-gray-800 w-[40px] h-[40px] rounded-full hover:shadow-lg hover:shadow-slate-500 transition-all duration-300">
                                <FaWhatsapp className='text-white text-xl' />
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div  data-aos="fade-up"
     data-aos-anchor-placement="center-bottom"  className='w-full md:ml-20'>
                        <h3 className="text-white font-semibold text-lg py-2">Quick Links</h3>
                        <div className="line"></div>
                        <ul className="py-5 space-y-4">
                            <li><Link to="/home" className="text-white  hover:text-blue-300 transition-all duration-300 ">Home</Link></li>
                            <li><Link to="/about" className="text-white  hover:text-blue-300 transition-all duration-300 ">About Us</Link></li>
                            <li><Link to="/contact" className="text-white  hover:text-blue-300 transition-all duration-300 ">Contact Us</Link></li>
                            <li><Link to="/blog" className="text-white  hover:text-blue-300 transition-all duration-300 ">Blogs</Link></li>
                        </ul>
                    </div>

                    {/* Shop Now */}
                    <div  data-aos="fade-up"
     data-aos-anchor-placement="center-bottom"  className='md:ml-10'>
                        <h3 className="text-white font-semibold text-lg py-2">Shop Now</h3>
                        <div className="line"></div>
                        <ul className="py-5 space-y-4 ">
                            <li><Link to="/collections" className="text-white hover:text-blue-300 transition-all duration-300">Collections</Link></li>
                            <li><Link to="/trending" className="text-white  hover:text-blue-300 transition-all duration-300">Trending Products</Link></li>
                            <li><Link to="/new-arrivals" className="text-white  hover:text-blue-300 transition-all duration-300">New Arrivals</Link></li>
                            <li><Link to="/featured" className="text-white  hover:text-blue-300 transition-all duration-300">Featured Products</Link></li>
                        </ul>
                    </div>

                    {/* Reach Us */}
                    <div  data-aos="fade-up"
     data-aos-anchor-placement="center-bottom" >
                        <h3 className="text-white font-semibold text-lg py-2">Reach Us</h3>
                        <div className="line"></div>

                        {/* Address */}
                        <div className="flex items-center gap-5 mt-6">
                            <div className="w-[40px] h-[40px] flex items-center justify-center rounded-full bg-gray-700">
                                <FaLocationDot className="text-white text-xl" />
                            </div>
                            <div>
                                <p className="text-white leading-6">98 / Village-Kahira , Bulandshahr</p>
                                <h4 className="font-bold text-white leading-6">Uttar Pradesh</h4>
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="flex items-center gap-5 mt-5">
                            <div className="w-[40px] h-[40px] flex items-center justify-center rounded-full bg-gray-700">
                                <FaPhoneAlt className="text-white text-xl" />
                            </div>
                            <h4 className="font-bold text-white  hover:text-blue-300 transition-all duration-300">+91-989-9080-892</h4>
                        </div>

                        {/* Email */}
                        <div className="flex items-center gap-5 mt-5">
                            <div className="w-[40px] h-[40px] flex items-center justify-center rounded-full bg-gray-700">
                                <MdEmail className="text-white text-xl" />
                            </div>
                            <a
                                href="mailto:adarsh721722@gmail.com"
                                className="text-blue-400 hover:underline"
                            >
                                adarsh721722@gmail.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            {/*--copyright--*/}
            <footer  className="footer dark:bg-[#2E3744] dark:text-white sm:footer-horizontal footer-center bg-base-300 text-base-content p-4">
                <aside>
                    <p  data-aos="fade-up"
     data-aos-anchor-placement="center-bottom" >Copyright © {new Date().getFullYear()} - All right reserved by Modiva E-Commerce </p>
                </aside>
            </footer>
        </footer>
    );
};

export default Footer;
