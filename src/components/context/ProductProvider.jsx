import { ProductContext } from "./ProductContext";
import productData from "../../data/Api.json";
import { useEffect, useState } from "react";
import axios from "axios";

export const ProductProvider = ({ children }) => {

  const [products] = useState(productData);
  const [shoesData, setShoesData] = useState([])
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState("");
  const [select, setSelect] = useState('')

  console.log(products);



  //add to cart
  const addToCart = (products, size, color,) => {
    setCart((prev) => [...prev, { ...products, size, color }])
  }



  //Remove cart
  const removeCart = (id) => {
    setCart(cart.filter((item) => item.id !== id))
  }


  //Shoes data
  useEffect(() => {
    const fetchShoes = async () => {
      try {
        const response = await axios.get('https://mocki.io/v1/967d37b7-4230-49da-80aa-fbb3687742b3');
        setShoesData(response.data.shoes)
        console.log('Shoe Data', response.data.shoes);

      } catch (error) {
        console.error('Shoes Error Fetching', error);

      }
    }
    fetchShoes()
  }, [])
  return (
    <ProductContext.Provider
      value={{
        products,
        shoesData,
        cart,
        search,
        select,
        setSelect,
        addToCart,
        removeCart,
        setSearch,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
