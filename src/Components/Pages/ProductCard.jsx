import React from 'react';
import { Link } from 'react-router';

const ProductCard = ({product}) => {
    const{title , _id , price_min , price_max }=product
    return (
        <div className="card bg-base-100  shadow-sm">
  <figure className="px-5 pt-10">
    <img
      src="https://cdn.britannica.com/09/241709-050-149181B1/apple-iphone-11-2019.jpg"
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{title}</h2>
    <p>price: ${price_min} - ${price_max}</p>
    <div className="card-actions">
      <Link to={`/productsDetails/${_id}`} className="btn border-primary w-full  btn-outline">View Details</Link>
    </div>
  </div>
</div>
    );
};

export default ProductCard;