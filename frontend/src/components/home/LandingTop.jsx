import React from 'react'
import {assets} from "../../assets/QuickBlog-Assets/assets"

function LandingTop() {
    return (
        <>
            <div className='mt-15 space-y-4 text-center'>

                <div className='flex justify-center bg-red500'>
                    <div className='flex items-center gap-2 bg-blue-100 text-xs p-1 rounded-full px-5 shadow-sm'>
                        <p>New AI feature integrated</p>
                        <img
                            src={assets.star_icon}
                            alt="star_icon"
                            style={{ width: "8px" }}
                        />
                    </div>
                </div>
                <div>
                    <h1 className='font-bold text-4xl' >Your own <span className='text-blue-700'> blogging </span> <br /> platform.</h1>
                </div>
                <div>
                    <p className='text-xs bgred-500 w-[60%] mx-auto px35'>This is your space to think out loud, to share what matters, and to write without filters. Whether it's one word or a thousand , your story starts right here.</p>
                </div>

            </div>
        </>
    )
}

export default LandingTop