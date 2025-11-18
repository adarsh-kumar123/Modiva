import React, { useContext } from 'react'
import { ProductContext } from '../context/ProductContext'
import EmptyCart from '../layouts/EmptyCart'
import WishList from '../reusableComponents/WishList'
import useCalculateLogics from '../../Utils/CalculateLogics'
const WishCard = ({ item, RemoveItem }) => {
    const { WishCard, removeWish } = useContext(ProductContext)
    if (WishCard.length===0) return <EmptyCart />
    return (
        <>
            <div className="container">
wjeggeg
            </div>
        </>
    )
}

export default WishCard