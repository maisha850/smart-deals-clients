import React from 'react';
import LatestProduct from '../Pages/LatestProduct';
const latestProductsPromise=fetch('http://localhost:3000/latest-products').then(res=>res.json())
const Home = () => {
    return (
        <div>
        <LatestProduct latestProductsPromise={latestProductsPromise}></LatestProduct>
        </div>
    );
};

export default Home;