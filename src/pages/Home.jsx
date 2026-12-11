import React from 'react'
import Hero from '../components/Hero'
import NewArrivals from '../components/NewArrivals'
import PopularProducts from '../components/PopularProducts'
import Blog from '../components/Blog'
import DailySheraDeals from '../components/DailySheraDeals'
import TopRanking from '../components/TopRanking'
import FlashSale from '../components/FlashSale'
import ForYou from '../components/ForYou'
import ClaimVouchers from '../components/ClaimVouchers'

const Home = () => {
    return (
        <div>

            <Hero />
            <PopularProducts />
            <ForYou />
            <ClaimVouchers />
            <DailySheraDeals />
            <TopRanking />
            <FlashSale />
            <NewArrivals />

            <Blog />
        </div >
    )
}

export default Home
