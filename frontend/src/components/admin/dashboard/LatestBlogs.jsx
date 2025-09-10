import React from 'react'
import { assets } from '../../../assets/QuickBlog-Assets/assets'
import { useBlogs } from '../../../context/BlogProvider';
import { IoIosClose } from "react-icons/io";
import { useState } from 'react';
import { useAuth } from '../../../context/authcontext/AuthProvider';
import axios from 'axios';
import handleDelete from '../../../utils/handleDelete';
import toast from 'react-hot-toast';

function LatestBlogs({ title }) {
    const { blogs } = useBlogs();
    const { user } = useAuth();
    const accessId = user?.access;

    const handlePublish = async (blogId, status) => {
        const API_URL = "http://localhost:8000/api"

        try {
            const config = {
                headers: {
                    "Content-Type": "Application/json",
                    "Authorization": `Bearer ${accessId}`
                }
            }

            const { data } = await axios.post(`${API_URL}/blog/publish`, { blogId, status }, config);
            if (data) {
                toast.success(status ? "Blog Published Successfully" : "Blog Unpublished Successfully")
            }

        } catch (error) {
            toast.error("Failed to perform action")

        }
    }

    return (
        <>
            <div className='w-[90vw] md:w-[600px] lg:w-[800px]'>
                <div>
                    <div className='flex items-center gap-2 mt-5 ml-4'>
                        {title === "All Blogs" ? "" :
                            <img src={assets.dashboard_icon_4} alt="assets.dashboard_icon_4" />
                        }
                        <div className='text-gray-600 text-sm'>{title}</div>
                    </div>
                    <div
                        id='scroll'
                        className={`mt-5 ${title === "All Blogs" ? "h-[80vh]" : ""} overflow-y-auto bgwhite rounded-xl bg-white`}
                        style={{ maxHeight: title === "All Blogs" ? "70vh" : "60vh" }}
                    >
                        <table
                            className='text-xs w-full'>
                            <thead className='sticky top-0 bg-white z-10'>

                                <tr className='border-b border-gray-300'>
                                    <th >#</th>
                                    <th>BlOG TITLE</th>
                                    <th>DATE</th>
                                    <th>STATUS</th>
                                    <th >ACTIONS</th>
                                    <th >Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    blogs.map((blog, idx) => {
                                        return <tr
                                            key={idx}
                                            className='text-gray-600 text-start border-b border-gray-300 hover:bggray-600'>
                                            <td className='font-semibold'>{idx + 1}</td>
                                            <td className=''>{blog?.title}</td>
                                            <td className=''>{
                                                new Date(blog?.createdAt).toLocaleDateString('en-US', {
                                                    weekday: "short",
                                                    year: "numeric",
                                                    month: "short",
                                                    day: "numeric"
                                                }).replaceAll("/", "-").replaceAll(",", "")
                                            }</td>
                                            <td >
                                                {blog?.publish ?
                                                    <span className='text-green-600'>Published</span> :
                                                    <span className='text-red-600'>Unpublished</span>}
                                            </td>
                                            <td>
                                                <span
                                                    onClick={() => handlePublish(blog?._id, !blog?.publish)}
                                                    className='flex bg-red500'>

                                                    {blog?.publish ?
                                                        <span className='border p-2 rounded-lg w-17 text-center cursor-pointer hover:bg-red-500  hover:text-white transition-all'>Unpublish</span>
                                                        :
                                                        <span className='border p-2 rounded-lg w-17 text-center cursor-pointer hover:bg-green-500 hover:text-white transition-all'> Publish</span>}
                                                </span>

                                            </td>
                                            <td
                                                onClick={() => handleDelete(blog?._id, accessId)}
                                                className='bg-red500 rounded-full'>
                                                <IoIosClose size={25} className='hover:bg-red-500 hover:text-white cursor-pointer bg-green500 text-pink-300 bg-pink-50 text-center border border-gray-100 rounded-full' />
                                            </td>
                                        </tr>
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}

export default LatestBlogs