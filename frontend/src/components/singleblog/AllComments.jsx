import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/QuickBlog-Assets/assets'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getCommentsById } from '../../utils/getCommentsById';
import { format } from 'timeago.js';
import { IoMdArrowRoundBack } from "react-icons/io";



function AllComments() {
    const [comments, setComments] = useState([]);
    const { id } = useParams();

    useEffect(() => {
        const fetchData = async () => {
            const allComments = await getCommentsById(id);
            setComments(allComments);

        }
        fetchData();
    }, [id])

    return (
        <>
            <div className=''>
                <Link to={`/blog/${id}`} className=''>
                    <IoMdArrowRoundBack size={30} className='bgred-500 bg-gray-200 hover:bg-gray-300 transition-all p-1 w-15 h-10 m-5  rounded-md ' />
                </Link>
                <div className='w-[80%] bgred-500 mx-auto space-y-5 py-2 relative'>
                    <h3 className='font-semibold'>Comments({comments.length}) </h3>
                    {
                        comments && comments.length > 0 ?
                            comments?.map((comment, idx) => {
                                return <div key={idx} className='flex items-start b-red-500 px-4 py-5 bg-purple-50 rounded-lg relative w-[100%] text-xs md:w-[600px]'>
                                    <img
                                        src={assets.user_icon}
                                        alt="user_icon"
                                        style={{ width: "30px" }}
                                    />
                                    <div className='bg-green500 px-2'>
                                        <h3 className='font-semibold'>{comment.name}</h3>
                                        <p className='text-gray-700 py-2 pb-5'>{comment?.comment}</p>
                                    </div>
                                    <span className='absolute right-5 bottom-2 text-gray-700'> {format(comment.createdAt)}</span>
                                </div>
                            })
                            : <div className='flex items-center justify-center b-red-500 px-4 py-5 bg-purple-50 rounded-lg relative w-[100%] text-md md:w-[600px] font-medium '>No Comments</div>
                    }

                </div>
            </div>

        </>
    )
}

export default AllComments