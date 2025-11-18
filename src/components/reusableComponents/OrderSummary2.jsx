import React from 'react'

const OrderSummary2 = ({ item, quantity, subTotal, shippingFee, taxFee, total }) => {
  return (
    <>
      <div className='order-summary my-10'>
        <h3 className="font-bold text-xl mb-4">Order Summary</h3>
        <div className="data-content flex items-center justify-between">
          <div className='flex items-center gap-4'>
            <img
              src={item.image}
              alt={item.title}
              className='w-16 h-16 rounded-md'
            />
            <div className='item-title'>
              <h4 className='text-sm font-bold'>{item.title}</h4>
              <p className='text-sm'>Quantity: {quantity}</p>
            </div>
          </div>
          <h4 className='font-semibold'>${item.price}</h4>
        </div>
        <div className="line-3"></div>
        <div className='flex items-center justify-between'>
          <p className='text-gray-800 py-2 dark:text-white'>Subtotal</p>
          <p className='font-semibold'>${subTotal.toFixed(2)}</p>
        </div>
        <div className='flex items-center justify-between'>
          <p className='text-gray-800 py-2 dark:text-white'>Shipping</p>
          <p className='font-semibold'>${shippingFee.toFixed(2)}</p>
        </div>
        <div className='flex items-center justify-between'>
          <p className='text-gray-800 py-2 dark:text-white'>Tax</p>
          <p className='font-semibold'>${taxFee.toFixed(2)}</p>
        </div>
        <div className="line-3"></div>
        <div className='flex items-center justify-between'>
          <p className='text-gray-800 py-2 font-bold dark:text-white'>Total</p>
          <p className='font-bold'>${total}</p>
        </div>
      </div>
    </>
  )
}

export default OrderSummary2