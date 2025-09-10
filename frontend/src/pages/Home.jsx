import React from 'react'
import Header from '../components/home/Header'
import LandingTop from '../components/home/LandingTop'
import SearchSection from '../components/home/SearchSection'
import FeatureImages from '../components/home/FeatureImages'
import Subscribe from '../components/home/Subscribe'
import Footer from '../components/home/Footer'

function Home() {
    return (
        <>
            <div id='hoe' className='w-[80%] mx-auto'>
                <Header title= "Login" />
                <LandingTop />
                <SearchSection />
                <FeatureImages />
                <Subscribe />

            </div>
            <Footer />
        </>
    )
}

export default Home