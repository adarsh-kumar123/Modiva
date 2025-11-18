import { createContext } from "react";
import productData from "../../data/Api.json";

// yahan seedha array hai, isliye shoesData me wrap kar diya
export const ProductContext = createContext({
  shoesData: productData
});
