import React from 'react'
import { IoShirtOutline } from "react-icons/io5";
import { GiArmoredPants } from "react-icons/gi";
import { TiWatch } from "react-icons/ti";
import { GiPirateCoat } from "react-icons/gi";
import { GiSkirt } from "react-icons/gi";

const Category = () => {
    return (
        <>
            <section className="container">
                <div data-aos="fade-up"
                    data-aos-anchor-placement="center-bottom" className="category-products my-16 mx-2 rounded-xl dark:bg-[#2e3744] bg-[#f8f8f8] px-5 py-16 flex flex-wrap items-center justify-center md:gap-10 lg:gap-36 gap-10">

                    <div className="category-icon flex flex-col items-center w-24">
                        <div className="icon-box dark:bg-gray-700 flex items-center justify-center w-[70px] h-[60px] bg-white icon-shadow rounded-md hover:shadow-xl transition-all  duration-300">
                            <IoShirtOutline className='text-2xl' />
                        </div>
                        <p className='px-3 pt-2 font-semibold text-sm'>T-shirt</p>
                        <p className='text px-2 py-1'>42 items</p>
                    </div>

                    <div className="category-icon flex flex-col items-center w-24">
                        <div className="icon-box dark:bg-gray-700 flex items-center justify-center w-[70px] h-[60px] bg-white icon-shadow rounded-md hover:shadow-xl transition-all  duration-300">
                            <GiArmoredPants className='text-2xl' />
                        </div>
                        <p className='px-3 pt-2 font-semibold text-sm'>Pants</p>
                        <p className='text px-2 py-1'>142 items</p>
                    </div>

                    <div className="category-icon flex flex-col items-center w-24">
                        <div className="icon-box dark:bg-gray-700 flex items-center justify-center w-[70px] h-[60px] bg-white icon-shadow rounded-md hover:shadow-xl transition-all  duration-300">
                            <TiWatch className='text-2xl' />
                        </div>
                        <p className='px-3 pt-2 font-semibold text-sm'>Watchs</p>
                        <p className='text px-2 py-1'>12 items</p>
                    </div>

                    <div className="category-icon flex flex-col items-center w-24">
                        <div className="icon-box dark:bg-gray-700 flex items-center justify-center w-[70px] h-[60px] bg-white icon-shadow rounded-md hover:shadow-xl transition-all  duration-300">
                            <GiPirateCoat className='text-2xl' />
                        </div>
                        <p className='px-3 pt-2 font-semibold text-sm'>Blazer</p>
                        <p className='text px-2 py-1'>17 items</p>
                    </div>

                    <div className="category-icon flex flex-col items-center w-36">
                        <div className="icon-box dark:bg-gray-700 flex items-center justify-center w-[70px] h-[60px] bg-white icon-shadow rounded-md hover:shadow-xl transition-all  duration-300">
                            <GiSkirt className='text-2xl' />
                        </div>
                        <p className='px-3 pt-2 font-semibold text-sm'>Women's Skirts</p>
                        <p className='text px-2 py-1'>30 items</p>
                    </div>

                </div>
            </section>
        </>
    )
}

export default Category
