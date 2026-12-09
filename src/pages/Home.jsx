import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import NewArrivals from '../components/NewArrivals'
import PopularProducts from '../components/PopularProducts'
import Blogs from '../components/Blogs'
const Home = () => {
    return (
        <div>

            <Hero />
            <PopularProducts />
            <NewArrivals />
            <Blogs />
        </div >
    )
}

export default Home
