import React, { useContext } from 'react';
import { ProductContext } from '../context/ProductContext';
import EmptyCart from '../layouts/EmptyCart';
import CartItem from '../reusableComponents/CartItem';
import OrderSummary from '../reusableComponents/OrderSummary';
import useCalculateLogics from '../../Utils/CalculateLogics';

const AddToCart = () => {
  const { cart, removeCart } = useContext(ProductContext);
  const { quantities, increase, decrease, subTotal, shippingFee, taxFee, total } = useCalculateLogics(cart);
  
  if (cart.length === 0) return <EmptyCart />;

  return (
    <div className="cart-container pt-24 pb-10 dark:bg-[#1F2937] bg-[#f8f8f8] px-4 lg:mt-7 lg:pb-20">
      <div className="container mx-auto">
        <div  className="cart-box lg:my-10">
          <h2 data-aos="fade-up" className="text-2xl md:text-3xl font-bold py-5">Shopping Cart</h2>
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Section */}
            <div  data-aos="fade-up" className="left-section  w-full lg:w-3/5 space-y-4">

              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  quantity={quantities[item.id]}
                  increase={() => increase(item.id)}
                  decrease={() => decrease(item.id)}
                  onRemove={removeCart}
                />
              ))}
            </div>

            {/* Right Section */}
            
            <div data-aos="fade-up" className="right-section w-full lg:w-2/5 lg:sticky lg:top-32">
              <OrderSummary
                cart={cart}
                quantities={quantities}
                subTotal={subTotal}
                shippingFee={shippingFee}
                taxFee={taxFee}
                total={total}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddToCart;
