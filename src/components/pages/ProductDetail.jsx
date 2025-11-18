import React, { useContext, useState } from 'react'
import { ProductContext } from '../context/ProductContext'
import { Link, useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import { FaRegHeart } from "react-icons/fa6";
import { MdOutlineLocalShipping } from "react-icons/md";
import { RiSecurePaymentLine } from "react-icons/ri";
import { MdOutlineRefresh } from "react-icons/md";

const ProductDetail = () => {
    const { products, addToCart } = useContext(ProductContext)
    const { id } = useParams();
    const [toggle, setToggle] = useState('')
    const [colorToggle, setColorToggle] = useState('')
    const nevigate = useNavigate();

    const product = products.find((item) => item.id === String(id))

    if (!product) {
        return <p className='mt-32 text-center text-lg'>Product not Found</p>
    }
    const showSize = () => {
        setToggle('size1')
    }
    const handleToggle = (id) => {
        setToggle(id)
    }
    const showColor = () => {
        setColorToggle('color1')
    }
    const handleColor = (id) => {
        setColorToggle(id)
    }
    const handleRating = () => {
        toast.success("Thanks for Feedback!")
    }

    const handleAddToCart = () => {
        if (!toggle || !colorToggle) {
            toast.error('Please select size and color before adding to cart!', {
                position: "top-center",
                autoClose: 3000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            })
        }
        else {
            addToCart(product, toggle, colorToggle)
            toast.success('Product added to cart!', {
                position: "top-center ",
                autoClose: 2000,
            })
            setTimeout(() => {
                nevigate(`/addtocart`)
            }, 2000)
        }
    }

    return (
        <>
            <ToastContainer />
            <div className="container mx-auto px-4 py-6">
                <div className="product-detail-container mt-24 lg:mt-36 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
                    <div  data-aos="fade-up" className="image-section lg:w-[50%] w-full">
                        <div className="single-image h-[470px]">
                            <img
                                src={product.image}
                                alt={product.image}
                                className='w-full object-cover rounded-lg h-full'
                            />
                        </div>
                        <div className="multi-image flex  items-center justify-between gap-4 my-5">
                            <div className="image h-[130px] lg:h-[210px]  w-[230px] lg:w-[190px] md:w-[233px]">
                                <img
                                    src={product.image}
                                    alt={product.image}
                                    className='rounded-lg w-full h-full object-cover'
                                />
                            </div>
                            <div className="image h-[130px] lg:h-[210px] w-[230px] lg:w-[190px] md:w-[233px]">
                                <img
                                    src={product.image}
                                    alt={product.image}
                                    className='rounded-lg w-full  h-full object-cover'
                                />
                            </div>
                            <div className="image h-[130px]  lg:h-[210px] w-[230px] lg:w-[190px] md:w-[233px]">
                                <img
                                    src={product.image}
                                    alt={product.image}
                                    className='rounded-lg w-full  h-full object-cover'
                                />
                            </div>
                        </div>
                    </div>

                    {/*--Product-Content--*/}
                    <div  data-aos="fade-up" className="product-information lg:w-1/2 w-full">
                        <div className="title-content">
                            <h2 className='font-bold text-3xl'>{product.title}</h2>
                            <div className="pricing-rating flex item-center my-3 gap-7">
                                <p className='font-semibold text-2xl py-2'>${product.price}</p>
                                <div className="rating2 flex items-center justify-center custom-border ">
                                    <div className="rating rating-md">
                                        <input onClick={handleRating} type="radio" name="rating-5" className="mask mask-star-2 bg-yellow-500 text-2xl" aria-label="1 star" />
                                    </div>
                                    <p className='pt-1 ml-1 font-semibold'>{product.rating} <span className='text-gray-500 dark:text-white'>(672 reviews)</span></p>
                                </div>
                            </div>
                        </div>
                        <div className="line2"></div>

                        {/*-size-*/}
                        <div className="size">
                            <p className='font-semibold lg:my-6'>Size</p>
                            <div className="size-column my-3 lg:flex item-center lg:gap-6 flex flex-wrap gap-6 ">
                                <button
                                    onClick={() => showSize()}
                                    className={`py-3 lg:px-10 px-12 dark:text-white rounded-md ${toggle === 'size1' ? 'bg-gray-950 text-white' : 'text-gray-700 border-3'}`}
                                >
                                    XS
                                </button>
                                <button
                                    onClick={() => {
                                        handleToggle('size2')
                                    }}
                                    className={`py-3 lg:px-10 px-12 dark:text-white rounded-md ${toggle === 'size2' ? 'bg-gray-950 text-white' : 'text-gray-700 border-3'}`}
                                >
                                    S
                                </button>
                                <button
                                    onClick={() => {
                                        handleToggle('size3')
                                    }}
                                    className={`py-3 lg:px-10 px-12 dark:text-white rounded-md ${toggle === 'size3' ? 'bg-gray-950 text-white' : 'text-gray-700 border-3'}`}
                                >
                                    M
                                </button>
                                <button
                                    onClick={() => {
                                        handleToggle('size4')
                                    }}
                                    className={`py-3 lg:px-10 dark:text-white px-12 rounded-md ${toggle === 'size4' ? 'bg-gray-950 text-white' : 'text-gray-700 border-3 '}`}
                                >
                                    L
                                </button>
                                <button
                                    onClick={() => {
                                        handleToggle('size5')
                                    }}
                                    className={`py-3 dark:text-white lg:px-10 px-12 rounded-md ${toggle === 'size5' ? 'bg-gray-950 text-white' : 'text-gray-700 border-3'}`}
                                >
                                    XL
                                </button>
                            </div>
                        </div>

                        {/*-Color-*/}
                        <div className="color my-8 lg:my-10">
                            <p className='font-semibold lg:my-6'>Color</p>
                            <div className="size-column my-3 lg:flex item-center lg:gap-6 flex flex-wrap gap-6 ">
                                <button
                                    onClick={() => showColor()}
                                    className={`py-3 lg:px-16 dark:text-white px-8 md:px-20 rounded-md ${colorToggle === 'color1' ? 'bg-gray-950 text-white' : 'text-gray-700 border-3'}`}
                                >
                                    White
                                </button>
                                <button
                                    onClick={() => {
                                        handleColor('color2')
                                    }}
                                    className={`py-3 dark:text-white lg:px-16 px-8 md:px-20 rounded-md ${colorToggle === 'color2' ? 'bg-gray-950 text-white' : 'text-gray-700 border-3'}`}
                                >
                                    Black
                                </button>
                                <button
                                    onClick={() => {
                                        handleColor('color3')
                                    }}
                                    className={`py-3 dark:text-white lg:px-16 px-8 md:px-20 rounded-md ${colorToggle === 'color3' ? 'bg-gray-950 text-white' : 'text-gray-700 border-3'}`}
                                >
                                    Gray
                                </button>

                            </div>
                        </div>
                        {/*--add to cart --*/}
                        <div className="addtocart ">
                            <button
                                onClick={handleAddToCart}
                                className='py-4 hover:bg-gray-900 transition-all duration-300 text-white bg-gray-950 lg:w-full rounded-md w-full '>
                                Add to Cart
                            </button>

                        </div>
                        <div className="line2"></div>

                        {/*-description--*/}
                        <div className="description my-2">
                            <div className="description-heading flex items-center justify-between">
                                <h3 className='text-xl font-semibold'>Description</h3>

                                <div className="wishlist mr-4">
                                    <Link to='/'>
                                        <div className="wish-list-box flex item-center ">
                                            <FaRegHeart className='text-3xl font-semibold pb-4' />
                                            <p className='font-semibold dark:text-white text-gray-700'>Add to Wishlist</p>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                            <p className='py-2 text-sm'>{product.description}</p>
                        </div>
                        <div className="line2"></div>

                        {/*--shipping--*/}
                        <div className="shipping-container flex items-center justify-between lg:px-10 ">
                            <div className="shipping-box ">
                                <div className="shipping-icon flex justify-center items-center">
                                    <MdOutlineLocalShipping className='text-2xl' />
                                </div>
                                <p className='text-center text-sm dark:text-white text-black'>Free Shipping</p>
                            </div>
                            <div className="shipping-box ">
                                <div className="shipping-icon flex justify-center items-center">
                                    <RiSecurePaymentLine className='text-2xl' />
                                </div>
                                <p className='text-center text-sm dark:text-white text-black'>Secure Payment</p>
                            </div>
                            <div className="shipping-box ">
                                <div className="shipping-icon flex justify-center items-center">
                                    <MdOutlineRefresh className='text-2xl' />
                                </div>
                                <p className='text-center text-sm dark:text-white text-black'>Free Returns</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductDetail
