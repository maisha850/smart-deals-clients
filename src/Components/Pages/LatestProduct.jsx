import React, { use } from 'react';
import ProductCard from './ProductCard';

const LatestProduct = ({latestProductsPromise}) => {
    const products = use(latestProductsPromise)
    console.log(products)

    return (
        <div>
            <h3 className='font-bold text-5xl mb-10'>Recent <span className='text-primary'>Products</span></h3>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {
                    products.map(product=><ProductCard key={product._id} product={product}></ProductCard>)
                }

            </div>
        </div>
    );
};

export default LatestProduct;