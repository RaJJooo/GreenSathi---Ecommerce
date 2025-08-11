import React from 'react'
import './Item.css'

const Item = ({ id, name, image, newprice, oldprice }) => {
  return (
    <div className="item">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>₹{newprice} <span style={{ textDecoration: 'line-through' }}>₹{oldprice}</span></p>
      <h2>ADD TO CART</h2>
    </div>
  )
}

export default Item

