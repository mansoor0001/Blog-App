import React from 'react'
import { assets, footer_data } from '../../assets/QuickBlog-Assets/assets'

function Footer() {
    return (
        <>
            <div className='bg-blue-50 pb-5 w-full'>
                <div className='w-[80%] mx-auto'>

                    <div className='flex pt-7 justify-between gap-7'>
                        <div className='space-y-2 w-[300px]'>
                            <img
                                src={assets.logo} alt="logo"
                                style={{ width: "120px" }}
                            />
                            <p className='text-xs text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis maxime cupiditate nemo rem atque ad ducimus quia molestiae, optio asperiores.</p>
                        </div>

                        {/* footer data */}
                        <div className='flex flex-wrap justify-between'>
                            {
                                footer_data?.map((data,idx)=>{
                                    return <div key={idx} className='space-y-1 mt-1 text-xs mx-auto text-gray-500 w-[150px] mb-2'>
                                
                                <h3 className='font-semibold mb-2 space-y-2 text-sm text-black'>{data?.title}</h3>
                                {
                                    data?.links?.map((link,idx)=>{
                                        return  <div key={idx}>{link}</div>
                                    })
                                }
                               

                            </div>
                                })
                            }
                            
                        </div>

                    </div>
                    <div className='h-[1px] w-full bg-gray-200 mt-7'></div>
                    {/* <hr className='bg-gray-100'/> */}
                    <p className='text-xs mt-2 text-center'>Copyright 2025 © QuickBlog - All Rights Reserved</p>
                </div>
            </div>
        </>
    )
}

export default Footer