import React, { useContext } from 'react'
import { ProductContext } from '../context/ProductContext'
import { Link } from 'react-router-dom'

const FeaturedBrand = () => {
  const { shoesData } = useContext(ProductContext)

  return (
    <div className="container mx-auto px-4">
      <div className="shoes-container dark:bg-[#2a323d] bg-[#F9FAFB] rounded-lg my-10">
        <h3 className='font-bold text-3xl text-center pt-16'>Featured Brand</h3>

        <div className="mt-8 mx-3">
          {shoesData && shoesData.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {shoesData.map((shoe) => (
                <div
                  key={shoe.id}
                  className="hover:shadow-lg transition-all card bg-base-100 w-full shadow-md rounded-lg"
                >
                  <figure className="h-48 overflow-hidden rounded-t-lg">
                    <img
                      src={shoe.image}
                      alt={shoe.title}
                      className="w-full h-full object-cover rounded-t-lg transition-transform duration-300 ease-in-out hover:scale-105"
                    />
                  </figure>
                  <Link to="/shop">
                    <div className="card-body flex items-center justify-center p-4">
                      <h2 className="card-title text-lg font-semibold hover:text-gray-500 duration-200">
                        {shoe.title}
                      </h2>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center py-10">No featured brands available.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default FeaturedBrand
