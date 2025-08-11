import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'

const LatestCollection = () => {
  // const { products }=useContext(ShopContext);
  // console.log(products);

  const context = useContext(ShopContext);
  console.log(context);

  return (
    <div>

    </div>
  )
}

export default LatestCollection;

