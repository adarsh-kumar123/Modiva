import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";

const EmptyCart = () => {
    return (
        <div  data-aos="fade-up" className="flex flex-col items-center justify-center min-h-[60vh] text-center lg:mt-36">
            {/* Cart Icon */}
            <FaShoppingCart className="text-gray-400 text-7xl mb-4" />

            {/* Heading */}
            <h2 className="text-2xl font-bold mb-2">Your Cart is Empty</h2>

            {/* Description */}
            <p className="text-gray-500 mb-6">
                Looks like you haven’t added anything to your cart yet.
            </p>

            {/* Go to Shop Button */}
            <Link
                to="/shop"
                className="bg-black  hover:bg-gray-900 text-white px-6 py-4 rounded-md font-medium flex items-center gap-2 transition-all duration-200"
            >
                Continue Shopping
                <FaArrowRightLong className="text-xl" />

            </Link>
        </div>
    );
};

export default EmptyCart;
