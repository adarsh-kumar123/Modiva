import React, { useContext } from 'react'
import { ProductContext } from '../context/ProductContext';

const WishList = () => {
    const { wishList } = useContext(ProductContext);
    console.log('wishlist',wishList)

    return (
        <>
            <div className="container">
                <div className="wish-list-container mt-40 mx-3">
                    <div className="heading">
                        <h3 className='font-bold text-3xl'>
                            My Wishlist
                        </h3>
                    </div>

                    <div className="item-details flex items-center justify-between w-[60%] my-10">
                        <p>Product Name</p>
                        <p>Price</p>
                        <p>Add To Cart</p>
                        <p>Remove</p>
                    </div>

                    <div className="line-2"></div>

                    <div>
                        {wishList.map((item) => {
                            return (
                                <div key={item.id} className='flex items-center my-4'>
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className='w-20 h-20 object-cover rounded'
                                    />
                                    <p className='ml-5'>{item.name}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </>
    )
}

export default WishList;
