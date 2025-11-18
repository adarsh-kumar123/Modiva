import  { useContext, useState } from 'react'
import { ProductContext } from '../context/ProductContext'
import { HiAdjustmentsHorizontal } from "react-icons/hi2";
import { Link, useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';

const Shop = () => {

  const { products, addToCart, search } = useContext(ProductContext)
  const [toggle, setToggle] = useState('color1')
  const [changeCategory, setChangeCategory] = useState('All Products  ')
  const [value, setValue] = useState(50)
  const { id } = useParams()
  const [shortFilter, setSortFilter] = useState('')
  const navigate = useNavigate()

  const product = products.find((item) => item.id === String(id))


  //searchFilter

  const filteredProducts = products.filter((item) => {
    const searchMatch = item.title.toLowerCase().includes(search.toLowerCase());

    if (changeCategory === "Man") {
      return searchMatch;
    }

    return (
      item.category?.toLowerCase() === changeCategory.toLowerCase() &&
      searchMatch
    );
  });

  //sortFilter
  const sortProducts = [...filteredProducts];
  if (shortFilter === 'lowToHigh') {
    sortProducts.sort((a, b) => b.price - a.price)
  }
  if (shortFilter === 'highToLow') {
    sortProducts.sort((a, b) => a.price - b.price)
  }


  const showProduct = () => {
    setToggle('color1')
  }

  const handleToggle = (id) => {
    setToggle(id)
  }

  const handleCategory = (category) => {
    setChangeCategory(category)
  }

  const handleAddToCart = (product) => {
    if (product) {
      addToCart(product)

    }
    else {
      navigate('/addtocart')

    }
  }

  return (
    <>
      <div className="container mx-3">
        <div className="shop-container mt-16 lg:pt-20  lg:mt-20 md:mt-36 mx-4">
          <div className="product-heading-sction ">
            {/*--mobile-click-filter*/}
            <div className='flex items-center justify-center'>
              <details className="dropdown block md:hidden w-full z-10 ">
                <summary className="btn my-10">Pricing Filter</summary>
                <ul className="menu dropdown-content bg-white rounded-box z-1 w-full  shadow-sm">
                  <div className="grid grid-cols-4 gap-6">
                    {/* Left Sidebar (Categories) */}
                    <div className="col-span-5 sticky top-7 h-max w-full">
                      <h2 className='dark:text-black text-3xl font-bold'>{changeCategory}</h2>
                      <h5 className=' dark:text-black text-xl font-semibold pt-5 '>Categories</h5>
                      <ul className="p-4 rounded-lg space-y-3">
                        <li
                          onClick={() => {
                            showProduct();
                            handleCategory('Men');
                          }}
                          className={`cursor-pointer  px-4 py-3 rounded-md font-semibold transition-all duration-300 ${toggle === 'color1'
                            ? 'bg-gray-950 text-white shadow-md '
                            : 'text-gray-700 dark:text-black hover:bg-gray-100 dark:hover:bg-gray-800 '
                            }`}
                        >
                          Men
                        </li>

                        <li
                          onClick={() => {
                            handleToggle('color2');
                            handleCategory('Women')
                          }
                          }
                          className={`cursor-pointer px-4 py-3 rounded-md font-semibold transition-all duration-300 ${toggle === 'color2'
                            ? 'bg-gray-950 text-white shadow-md'
                            : 'text-gray-700 dark:text-black hover:bg-gray-100'
                            }`}
                        >
                          Women
                        </li>

                        <li
                          onClick={() => {

                            handleToggle('color3')
                            handleCategory('Accessories')
                          }
                          }

                          className={`cursor-pointer px-4 py-3 rounded-md font-semibold transition-all duration-300 ${toggle === 'color3'
                            ? 'bg-gray-950 text-white shadow-md'
                            : 'text-gray-700 dark:text-black hover:bg-gray-100'
                            }`}
                        >
                          Accessories
                        </li>

                        <li
                          onClick={() => {
                            handleToggle('color4');
                            handleCategory('Sunglasses')
                          }
                          }
                          className={`cursor-pointer px-4 py-3 rounded-md font-semibold transition-all duration-300 ${toggle === 'color4'
                            ? 'bg-gray-950 text-white shadow-md'
                            : 'text-gray-700 dark:text-black hover:bg-gray-100'
                            }`}
                        >
                          Sunglasses
                        </li>

                        <li
                          onClick={() => {
                            handleToggle('color5');
                            handleCategory(`Women's Skirts`)

                          }

                          }
                          className={`cursor-pointer px-4 py-3 rounded-md font-semibold transition-all duration-300 ${toggle === 'color5'
                            ? 'bg-gray-950 text-white shadow-md'
                            : 'text-gray-700 dark:text-black hover:bg-gray-100'
                            }`}
                        >
                          Women's Skirts
                        </li>
                        <li
                          onClick={() => {
                            handleToggle('color6');
                            handleCategory(`Clothing`)

                          }

                          }
                          className={`cursor-pointer px-4 py-3 rounded-md font-semibold transition-all duration-300 ${toggle === 'color5'
                            ? 'bg-gray-950 text-white shadow-md'
                            : 'text-gray-700 dark:text-black hover:bg-gray-100'
                            }`}
                        >
                          Clothing
                        </li>
                      </ul>
                      {/*--Newsest--*/}
                      <div >
                        <div className="filter flex items-center gap-4">
                          <h5 className='dark:text-black text-xl font-semibold '>Newest</h5>
                          <div className="dropdown mt-5">
                            <HiAdjustmentsHorizontal className='text-2xl text-gray-500 mb-4' />
                          </div>
                        </div>
                        <div className="price-filter flex items-center gap-3 my-2">
                          <p className='font-semibold text-gray-700'>Price:Low to High</p>
                          <input type="checkbox" defaultChecked className="checkbox checkbox-neutral" />
                        </div>
                        <div className="price-filter flex items-center gap-3 my-2">
                          <p className='font-semibold text-gray-700'>Price:High to Low</p>
                          <input type="checkbox" defaultChecked className="checkbox checkbox-neutral" />
                        </div>
                      </div>
                      {/*-Price range-*/}
                      <div className='mb-10'>
                        <h5 className='text-xl font-semibold pt-5 '>Price Range</h5>
                        <input type="range"
                          min={0}
                          max="100"
                          value={value}
                          onChange={(e) => setValue(e.target.value)}
                          className="range range-neutral my-3"
                        />
                        <div className="range flex items-center justify-between">
                          <p>${value}</p>
                          <p>$100</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </ul>
              </details>
            </div>

            <div className="grid grid-cols-4 gap-6 w-full ">
              {/* Left Sidebar (Categories) */}
              <div className="col-span-1 sticky top-7 h-max hidden md:block">
                <h2 className='text-3xl font-bold'>{changeCategory}</h2>
                <h5 className='text-xl font-semibold pt-5 '>Categories</h5>
                <ul className="p-4 rounded-lg space-y-3">
                  <li
                    onClick={() => {
                      showProduct();
                      handleCategory('Men');
                    }}
                    className={`cursor-pointer px-4 py-3 rounded-md font-semibold transition-all duration-300 ${toggle === 'color1'
                      ? 'bg-gray-950 text-white shadow-md md:text-sm'
                      : 'text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 '
                      }`}
                  >
                    Men
                  </li>

                  <li
                    onClick={() => {
                      handleToggle('color2');
                      handleCategory('Women')
                    }
                    }
                    className={`cursor-pointer px-4 py-3 rounded-md font-semibold transition-all duration-300 ${toggle === 'color2'
                      ? 'bg-gray-950 text-white shadow-md md:text-sm'
                      : 'text-gray-700  dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                  >
                    Women
                  </li>

                  <li
                    onClick={() => {

                      handleToggle('color3')
                      handleCategory('Accessories')
                    }
                    }

                    className={`cursor-pointer px-4 py-3 rounded-md font-semibold transition-all duration-300 ${toggle === 'color3'
                      ? 'bg-gray-950 text-white shadow-md md:text-sm'
                      : 'text-gray-700  dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                  >
                    Accessories
                  </li>

                  <li
                    onClick={() => {
                      handleToggle('color4');
                      handleCategory('Sunglasses')
                    }
                    }
                    className={`cursor-pointer px-4 py-3 rounded-md font-semibold transition-all duration-300 ${toggle === 'color4'
                      ? 'bg-gray-950 text-white shadow-md md:text-sm'
                      : 'text-gray-700  dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                  >
                    Sunglasses
                  </li>

                  <li
                    onClick={() => {
                      handleToggle('color5');
                      handleCategory(`Women's Skirts`)

                    }

                    }
                    className={`cursor-pointer px-4 py-3 rounded-md font-semibold transition-all duration-300 ${toggle === 'color5'
                      ? 'bg-gray-950 text-white shadow-md md:text-sm'
                      : 'text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                  >
                    Women's Skirts
                  </li>
                  <li
                    onClick={() => {
                      handleToggle('color6');
                      handleCategory(`Clothing`)

                    }

                    }
                    className={`cursor-pointer px-4 py-3 rounded-md font-semibold transition-all duration-300 ${toggle === 'color5'
                      ? 'bg-gray-950 text-white shadow-md md:text-sm'
                      : 'text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                  >
                    Clothing
                  </li>
                </ul>
                {/*--Newsest--*/}
                <div >
                  <div className="filter flex items-center gap-4">
                    <h5 className='text-xl font-semibold '>Newest</h5>
                    <div className="dropdown mt-5">
                      <HiAdjustmentsHorizontal className='text-2xl text-gray-500 mb-4' />
                    </div>
                  </div>
                  <div className="price-filter flex items-center gap-3 my-2">
                    <p className='font-semibold dark:text-white text-gray-700'>Price:High to Low</p>
                    <input type="checkbox" name='btn' checked={shortFilter === 'lowToHigh'} onChange={() => setSortFilter("lowToHigh")}
                      className="checkbox checkbox-neutral dark:bg-white dark:text-gray-800" />
                  </div>
                  <div className="price-filter flex items-center gap-3 my-2">
                    <p className='font-semibold text-gray-700  dark:text-white'>Price:Low to High</p>
                    <input name='btn' checked={shortFilter==='highToLow'} onChange={()=>setSortFilter("highToLow")} type="checkbox" className="checkbox checkbox-neutral dark:bg-white dark:text-gray-800" />
                  </div>
                </div>
                {/*-Price range-*/}
                <div className='mb-10'>

                  <h5 className='text-xl font-semibold pt-5 '>Price Range</h5>
                  <input type="range"
                    min={0}
                    max="100"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="range range-neutral my-3 dark:bg-white "
                  />
                  <div className="range flex items-center justify-between ">
                    <p>${value}</p>
                    <p>$100</p>
                  </div>
                </div>

              </div>


              {/* Right Content (Products) */}

              <div className="md:col-span-3 col-span-4">

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3  gap-6">

                  {sortProducts.map((product) => (
                    <div data-aos="fade-up"
                      data-aos-anchor-placement="center-bottom" key={product.id} className="bg-white dark:bg-[#283241] shadow-md rounded-xl w-full">
                      <div className="w-full h-52 flex rounded-t-xl items-center justify-center bg-gray-50 overflow-hidden group">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="h-full rounded-t-xl w-full object-cover transition-transform duration-300 group-hover:scale-105 "
                        />
                      </div>
                      <div className="p-4">
                        <Link to={`/productdetail/${product.id}`}>
                          <h2 className="text-lg font-semibold ">{product.title}</h2>
                        </Link>

                        <p className="text-gray-600 text-sm mt-1 dark:text-white">${product.price}</p>
                        <div className="mt-2 flex justify-between items-center">
                          <span className="text-xs bg-gray-200 dark:bg-gray-600 px-2 py-1 rounded-md">NEW</span>
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="text-sm dark:bg-white dark:text-black bg-black text-white px-3 py-1 rounded-md hover:bg-gray-800">
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Shop