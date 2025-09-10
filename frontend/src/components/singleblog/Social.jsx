import React from 'react'
import { assets } from '../../assets/QuickBlog-Assets/assets'

function Social() {
    return (
        <>
            <div>
                <div className='space-y-3 mt-15 text-xs'>
                    <h3 className='font-bold space-y-2'>Share this article on social media</h3>
                    <div className='bg-red500 flex'>
                        <img style={{"width" : "40px"}} src={assets.facebook_icon} alt="facebook_icon" className='cursor-pointer' />
                        <img style={{"width" : "40px"}} src={assets.twitter_icon} alt="facebook_icon" className='cursor-pointer' />
                        <img style={{"width" : "40px"}} src={assets.googleplus_icon} alt="facebook_icon" className='cursor-pointer' />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Social