import React, { useEffect, useState } from 'react'
import getShortDescription from '../../utils/getShortDescription';
import { useBlogs } from '../../context/BlogProvider';
import { Link } from 'react-router-dom';


function FeatureImages() {
    const { blogs, filteredBlogs } = useBlogs();

    return (
        <>


            <div className='mt-10 flex flex-wrap gap-3 justify-center'>

                
                {
                    (filteredBlogs?.length > 0 ? filteredBlogs : blogs).map((blog, idx) => {
                        return blog?.publish && <Link
                            to={`/blog/${blog._id}`}
                            key={idx}
                            className='rounded-lg overflow-hidden w-[230px] shadow-md h-[300px] cursor-pointer'>
                            <img
                                src={blog?.thumbnail}
                                alt=""
                                style={{ width: "230px" , height : "130px",position : "fill" }}
                            />
                            <div className='p-2 px-4'>

                                <div className='text-start'>
                                    <span className='text-[10px] bg-blue-400 rounded-full text-white py-0.5 px-2'>{blog.category}</span>

                                </div>
                                <div className='text-start text-sm font-semibold mt-2'>
                                    <p> {blog?.title} </p>
                                </div>
                                <div className='text-justify text-xs mt-2'>
                                    <p>{getShortDescription(blog?.description, 100)}</p>
                                    {/* <p>{data?.description.slice(0,100)}</p> */}
                                </div>
                            </div>
                        </Link>
                    })
                }
            </div>
        </>
    )
}

export default FeatureImages