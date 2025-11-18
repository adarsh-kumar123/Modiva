import { Link } from 'react-router-dom';

const HeroBanner = () => {
    return (

        <div  className="relative mt-[60px] sm:mt-24 md:mt-[90px] h-[400px] sm:h-[400px] md:h-[500px] w-full bg-cover bg-center bg-[url('/banner.jpg')]">
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Content */}
            <div className="container relative z-10 top-[24%]">
                <div data-aos="fade-up" className="relative z-10 top-[24%] md:top-[30%] items-center  h-full  px-4">
                    <h1 className="text-5xl sm:text-6xl text-white font-bold mb-2">
                        New Season Arrivals
                    </h1>
                    <p className="text-white text-lg md:mt-4">
                        Check out all the new trends and styles for 2025
                    </p>
                    <div className="shop-now ">
                        <Link to='/shop' className='text-gray-900 rounded-md bg-white inline-block md:my-5 my-3 hover:bg-gray-800 transition-all duration-200 cursor-pointer hover:text-white font-semibold py-5 px-7'>
                            Shop Now!
                        </Link>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default HeroBanner;
