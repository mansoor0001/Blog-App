import React from 'react'

function Subscribe() {
    return (
        <>
            <div className='py-10 mt-15 text-center'>
                <div className=''>
                    <h2 className='text-3xl font-semibold'>Never Miss a Blog!</h2>
                    <p className='text-sm text-gray-500 mt-1'>Subscribe to get the latest blog, new tech, and exclusive news.</p>
                    <div className='mt-5 bgred-500 w-[320px] sm:w-[550px] mx-auto relative'>

                        <input
                            type="email"
                            name=""
                            placeholder='Enter your email id'
                            className='outline-none border border-gray-200 rounded-md px-3 py-2 w-full text-xs'
                        />
                        <button className='bg-blue-700 h-full rounded-r-lg px-7 text-white text-xs absolute right-0'>Subscribe</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Subscribe