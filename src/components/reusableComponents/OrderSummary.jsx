import React from 'react';
import { RiSecurePaymentLine } from "react-icons/ri";
import { Link } from 'react-router-dom';

const OrderSummary = ({  subTotal, shippingFee, taxFee, total }) => {
    return (
        <div className="checkout dark:bg-[#273446] bg-white border rounded-xl py-5 px-6 shadow-md">
            <h4 className="font-bold text-lg md:text-xl py-2">Order Summary</h4>



            <div className="border-t my-2"></div>

            <div className="flex items-center justify-between">
                <p className="text-gray-500 py-2 dark:text-white">Subtotal</p>
                <h5 className="text-sm font-semibold dark:text-white">${subTotal.toFixed(2)}</h5>
            </div>

            <div className="flex items-center justify-between">
                <p className="text-gray-500 py-2 dark:text-white">Shipping</p>
                <h5 className="text-sm font-semibold dark:text-white">${shippingFee.toFixed(2)}</h5>
            </div>

            <div className="flex items-center justify-between">
                <p className="text-gray-500 py-2 dark:text-white">Tax</p>
                <h5 className="text-sm font-semibold">${taxFee.toFixed(2)}</h5>
            </div>

            <div className="border-t my-2"></div>

            <div className="flex items-center justify-between">
                <p className="font-bold py-2">Total</p>
                <h5 className="text-base font-bold">${total.toFixed(2)}</h5>
            </div>
            <div className="checkout flex items-center justify-center w-full mt-4 ">
                <Link to="/checkout" className="w-full">
                    <button className="bg-black text-white w-full py-3 rounded-md text-sm md:text-base hover:bg-gray-900 transition-colors duration-300">
                        Proceed to Checkout
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default OrderSummary;
