import React from 'react'
import Hero from '../components/Hero'
import NewArrivals from '../components/NewArrivals'
import PopularProducts from '../components/PopularProducts'
import Blog from '../components/Blog'
const Home = () => {
    return (
        <div>

            <Hero />
            <PopularProducts />
            <NewArrivals />
            <Blog />
        </div >
    )
}

export default Home
