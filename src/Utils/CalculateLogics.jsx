import { useEffect, useState } from "react";

const useCalculateLogics = (cart = []) => {
  if (!Array.isArray(cart)) cart = [];

  const [quantities, setQuantities] = useState({});

  // Initialize quantities when cart changes
  
  useEffect(() => {
    const initialQuantities = cart.reduce((acc, item) => {
      acc[item.id] = acc[item.id] || 1;
      return acc;
    }, {});
    setQuantities(initialQuantities);
  }, [cart]);

  const increase = (id) => {
    setQuantities((prev) => ({ ...prev, [id]: (prev[id] || 1) + 1 }));
  };

  const decrease = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1,
    }));
  };

  // Calculate totals
  const subTotal = cart.reduce(
    (acc, item) => acc + (item.price || 0) * (quantities[item.id] || 1),
    0
  );
  const shippingFee = cart.reduce(
    (acc, item) => acc + (item.shipping || 0) * (quantities[item.id] || 1),
    0
  );
  const taxFee = cart.reduce(
    (acc, item) => acc + (item.price || 0) * (quantities[item.id] || 1) * (item.tax || 0),
    0
  );
  const total = subTotal + shippingFee + taxFee;

  return { quantities, increase, decrease, subTotal, shippingFee, taxFee, total };
};

export default useCalculateLogics;
