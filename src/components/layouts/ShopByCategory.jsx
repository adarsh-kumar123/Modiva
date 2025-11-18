import { Link } from 'react-router-dom'

const ShopByCategory = () => {
  return (
    <div   className="container">
      <h2 className='text-center font-bold md:text-4xl md:mt-16 text-2xl mt-10'>
        Shop by Category
      </h2>
      <div data-aos="fade-up"
     data-aos-anchor-placement="center-bottom" className="category-section mx-3 my-10 md:flex md:items-center md:justify-between md:my-10 gap-6">

        {/* Women's Collection */}
        <div className="relative overflow-hidden md:w-[48%] h-[450px] rounded-xl group">
          <div className="absolute inset-0 bg-[url('/women.jpg')] bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-105"></div>
          <div className="absolute inset-0 bg-black/25 rounded-xl"></div>

          {/* content */}
          <div className="relative z-10">
            <p className='text-white text-4xl text-center pt-[30%]'>Women's Collection</p>
            <p className='text-white text-center py-3 leading-6 mx-20'>
              Discover our latest women's fashion collection with up to 50% off
            </p>
          </div>
          <div className="shop-btn flex items-center mb-10 justify-center relative z-10">
            <Link to="/shop" className='bg-white dark:bg-gray-800 py-4 px-6 rounded-md my-10'>
              Shop Women
            </Link>
          </div>
        </div>

        {/* Men's Collection */}
        <div className="relative overflow-hidden md:w-[48%] h-[410px] md:h-[450px] rounded-xl group my-10 md:my-0">
          <div className="absolute inset-0 bg-[url('/men.jpg')] bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-105"></div>
          <div className="absolute inset-0 bg-black/25 rounded-xl"></div>

          {/* content */}
          <div className="relative z-10">
            <p className='text-white text-4xl text-center pt-[30%]'>Men's Collection</p>
            <p className='text-white text-center py-3 leading-6 mx-20'>
              Explore our premium men's fashion collection with new arrivals
            </p>
          </div>
          <div className="shop-btn flex items-center justify-center relative z-10">
            <Link to="/shop" className='bg-white  dark:bg-gray-800 py-4 px-6 rounded-md my-10'>
              Shop Men
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}

export default ShopByCategory
