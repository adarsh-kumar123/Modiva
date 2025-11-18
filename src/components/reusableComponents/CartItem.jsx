import { RiDeleteBin6Line } from "react-icons/ri";
const CartItem = ({ item, onRemove, increase, decrease, quantity }) => {


  return (
    <div className="add-cart w-full border dark:bg-[#273446] bg-white rounded-xl p-4  flex justify-between gap-4">
      {/* Image */}
      <div className="image-section w-[100px] h-[100px] ">
        <img
          src={item.image}
          alt={item.title}

          className="w-full h-full rounded-md object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="product-content flex-1 w-full">
        <div className="flex justify-between items-start">
          <h4 className="font-semibold text-sm md:text-base">{item.title}</h4>
          <button
            className="remove-icon ml-2"
            onClick={() => onRemove(item.id)}
          >
            <RiDeleteBin6Line className="text-xl text-gray-500 hover:text-red-500" />
          </button>
        </div>

        <p className="text-sm py-1 dark:text-white text-gray-500 ">${item.price}</p>

        {/* Quantity + Price */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-2">
          <div className="quantity flex items-center border rounded-md overflow-hidden w-[140px]">
            <button
              onClick={() => decrease(item.id)}
              className="w-[40px] dark:text-white font-semibold text-2xl text-gray-500 dark:hover:bg-gray-800 hover:bg-gray-100"
            >
              -
            </button>
            <span className="flex-1 text-center dark:text-white text-gray-700 font-semibold text-lg">
              {quantity}
            </span>
            <button
              onClick={() => increase(item.id)}
              className="w-[40px] dark:text-white font-semibold text-2xl text-gray-500 dark:hover:bg-gray-800 hover:bg-gray-100"
            >
              +
            </button>
          </div>

          <p className="text-sm font-semibold "> ${(item.price * (quantity || 1)).toFixed(2)}

          </p>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
