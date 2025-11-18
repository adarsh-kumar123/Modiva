import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRightLong } from "react-icons/fa6";
import { BsCart2 } from "react-icons/bs";
import { ProductContext } from '../../components/context/ProductContext';
const FeaturedProduct = () => {
  const { products, addToCart } = useContext(ProductContext);

  const handleCart = (product) => {
    addToCart(product)
  }



  return (
    <div className="container">
      {/* Heading */}
      <div className="featured-product-heading mx-3 flex items-center justify-between">
        <h2  className="md:text-3xl font-semibold text-2xl">Featured Products</h2>
        <Link to="/shop" className="flex gap-1">
          <p className='dark:text-gray-500'>View All</p>
          <FaArrowRightLong className="text-sm text-gray-500" />
        </Link>
      </div>

      {/* Products Grid */}
      <div className="mt-8 mx-3">
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div  data-aos="fade-up"
     data-aos-anchor-placement="center-bottom" 
                key={product.id}
                className="card bg-base-100 dark:bg-[#2E3744] shadow-hover rounded-lg"
              >
                <figure className="relative">
                  <div className="w-full h-[220px]">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover rounded-t-lg"
                      loading="lazy"
                    />

                    {/* Cart Icon */}
                    <div
                      onClick={() => handleCart(product)}
                      className="cart dark:bg-gray-800 flex items-center justify-center shadow-lg absolute top-6 right-5 w-[45px] h-[45px] hover:bg-gray-100 transition-all duration-300 rounded-full bg-white">
                      <BsCart2 className="text-lg cursor-pointer" />
                    </div>

                   
                  </div>
                </figure>
                <div className="card-body p-4">
                  <h2 className="card-title text-lg font-semibold">{product.title}</h2>
                  <p className="text-gray-800 dark:text-white font-semibold text-lg">₹{product.price}</p>
                  <div className="card-actions mt-2">
                    <Link to={`/productdetail/${product.id}`} key={product.id}>
                      <button className="btn dark:bg-gray-600 btn-primary w-full">Buy Now</button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p>Loading Products...</p>
        )}
      </div>
    </div>
  );
};

export default FeaturedProduct;
