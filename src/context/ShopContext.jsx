// import { createContext } from "react";
// import { products } from "../assets/assets.js";
// export const ShopContext = createContext();
// // console.log("ShopContext loaded", products);
// const ShopContextProvider = (props)=>{

//   const currency='₹';
//   const delivery_fee=10;

//   const value={
//     products, currency, delivery_fee
//   };
//   return(
//     <ShopContext.Provider value={value}>
//       {props.children}
//     </ShopContext.Provider>
//   )
// }
// export default ShopContextProvider;


import { createContext } from "react";
import { products } from "../assets/assets.js";

// 1. Create context with safe default values
export const ShopContext = createContext({
  products: [],
  currency: '₹',
  delivery_fee: 0
});

// 2. Explicit default export
const ShopContextProvider = ({ children }) => {
  const value = {
    products: products || [], // Fallback empty array
    currency: '₹',
    delivery_fee: 10
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider; // Must be default