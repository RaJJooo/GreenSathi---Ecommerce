import React from "react";
import data_products from "../assets/data_indoor";
import Item from "../components/Item/Item";

const Popular_indoor = () => {
  return (
    <div className="text-[rgb(57, 56, 56)] flex flex-col items-center">
      <h1 className="text-3xl pt-10">POPULAR IN INDOORS</h1>
      <hr className="border-t-3 w-1/4 mb-5" />
      <div className="flex items-center h-70">
        {data_products.map((item, i) => (
          <Item
            key={i}
            id={item.id}
            name={item.name}
            image={item.image}
            newprice={item.new_price}
            oldprice={item.old_price}
          />
        ))}
      </div>
    </div>
  );
};

export default Popular_indoor;
