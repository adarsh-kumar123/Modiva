import React, { useContext, useState } from 'react';
import { FaMagnifyingGlass } from "react-icons/fa6";
import { FaRegUser } from "react-icons/fa";
import { BsCart3 } from "react-icons/bs";
import { Link, useNavigate } from 'react-router-dom';
import { IoMenu, IoClose } from "react-icons/io5";
import { MdLightMode } from "react-icons/md";
import { ProductContext } from '../context/ProductContext';
import { toast } from 'react-toastify';

const Header = () => {

    const [toggle, setToggle] = useState(false);
    const [localSearch, setLocalSearch] = useState("");

    const { cart, setSearch,setSelect } = useContext(ProductContext);

    const navigate = useNavigate();

    const cartCount = cart.reduce(
        (acc, item) => acc + (item.quantity || 1),
        0
    );

    const handleSearch = () => {
        setSearch(localSearch);   
        if (localSearch.trim() !== "") {
            navigate("/shop");    
        }
        else{
            toast.error('Please search products!')
        }
    };
     const handleSelect=(e)=>{
        setSelect(e.target.value)
        navigate('/shop')
     }

    console.log("Search Input:", setSearch);

    return (
        <header className="bg-white dark:bg-gray-800 fixed top-0 z-20 w-full backdrop-blur-md bg-white/40 shadow-md">
            <div className="container mx-auto px-3">
                <div className="flex justify-between items-center py-4">

                    {/* Logo */}
                    <div className="logo">
                        <h2 className="text-black text-2xl sm:text-3xl font-semibold dark:text-white">
                            Mo<span className="text-gray-500">diva</span>
                        </h2>
                    </div>

                    {/* SEARCH BAR */}
                    <div className="search-bar dark:bg-gray-700 bg-white hidden md:flex items-center justify-between w-full max-w-[580px] md:w-[420px] lg:w-[580px] border py-2 px-3 rounded-lg">

                        <select onChange={handleSelect} className="outline-none mr-3 text-sm cursor-pointer dark:bg-gray-700 dark:text-gray-300 bg-white text-gray-600">
                            <option value="">All Categories</option>
                            <option value="Men">Men's</option>
                            <option value="Women">Women's</option>
                            <option value="Accessories">Accessorices</option>z
                            <option value="Sunglasses">Sunglassess</option>z
                        </select>

                        <div className="flex items-center flex-1 border-l pl-3">
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={localSearch}
                                onChange={(e) => setLocalSearch(e.target.value)}
                                className="flex-1 outline-none text-sm text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                            />

                            <FaMagnifyingGlass
                                className="ml-2 text-gray-500 cursor-pointer"
                                onClick={handleSearch}
                            />                        </div>
                    </div>

                    {/* FEATURES */}
                    <div className="features flex items-center justify-between gap-5">

                        {/* Dark Mode */}
                        <div>
                            <MdLightMode
                                onClick={() => document.documentElement.classList.toggle("dark")}
                                className="text-2xl cursor-pointer dark:text-yellow-500"
                            />
                        </div>

                        {/* Account */}
                        <Link to="/account">
                            <div className="account hidden md:flex items-center gap-2">
                                <FaRegUser className="text-lg" />
                                <p className="pt-2">Account</p>
                            </div>
                        </Link>

                        {/* Cart */}
                        <Link to="/addtocart">
                            <div className="cart relative">
                                <BsCart3 className="text-2xl" />

                                {cartCount > 0 && (
                                    <div className="cart-box flex items-center justify-center absolute -top-2 -right-2">
                                        <p className="w-[20px] h-[20px] flex items-center justify-center rounded-full bg-red-500 text-white text-xs font-semibold">
                                            {cartCount}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </Link>

                        {/* Hamburger */}
                        <div className="md:hidden cursor-pointer" onClick={() => setToggle(!toggle)}>
                            {toggle ? (
                                <IoClose className="text-2xl" />
                            ) : (
                                <IoMenu className="text-2xl" />
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* BOTTOM MENU */}
            <div className="bottom-header dark:bg-gray-800 bg-[#414652] hidden md:block">
                <div className="container mx-auto px-3">
                    <nav>
                        <ul className="flex py-4 item-center gap-8">
                            <li className="text-white hover:text-orange-300"><Link to="/">Home</Link></li>
                            <li className="text-white hover:text-orange-300"><Link to="/shop">Shop</Link></li>
                            <li className="text-white hover:text-orange-300"><Link to="/blog">Blog</Link></li>
                            <li className="text-white hover:text-orange-300"><Link to="/about">About Us</Link></li>
                            <li className="text-white hover:text-orange-300"><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </nav>
                </div>
            </div>

            {/* MOBILE MENU */}
            {toggle && (
                <div className="md:hidden dark:bg-white backdrop-blur-md bg-white/30">
                    <ul className="flex flex-col py-4 px-3 gap-4">
                        <li className="text-gray-600"><Link to="/">Home</Link></li>
                        <li className="text-gray-600"><Link to="/shop">Shop</Link></li>
                        <li className="text-gray-600"><Link to="/blog">Blog</Link></li>
                        <li className="text-gray-600"><Link to="/about">About Us</Link></li>
                        <li className="text-gray-600"><Link to="/contact">Contact Us</Link></li>
                        <li className="text-gray-600"><Link to="/account">Login</Link></li>
                        <li className="text-gray-600"><Link to="/signup">Signup</Link></li>
                    </ul>
                </div>
            )}
        </header>
    );
};

export default Header;
