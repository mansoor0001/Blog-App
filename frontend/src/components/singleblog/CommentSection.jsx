import React, { useEffect, useState } from 'react'
import { assets } from '../../assets/QuickBlog-Assets/assets'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getCommentsById } from '../../utils/getCommentsById';
import { format } from 'timeago.js';
import AddComment from './AddComment';
import Social from './Social';


function CommentSection() {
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
                <div className='bg-red500 w-[70%] bgred-500 mx-auto space-y-5 py-2 relative mt-10 '>
                    <h3 className='font-semibold text-sm'>Comments({comments.length}) </h3>
                    {
                        comments && comments.length > 0 ?
                            comments?.slice(0, 3).map((comment, idx) => {
                                return <div key={idx} className='flex items-start px-4 pt-4 bg-purple-50 rounded-lg relative w-[100%] text-xs sm:w-[500px]'>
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
                            : <div className='flex items-center justify-center b-red-500 px-4 py-3 bg-purple-50 rounded-lg relative  text-md w-[90%] md:w-[500px] font-medium '>No Comments</div>
                    }
                    <div className='absolute left-0 hover:text-blue-400 text-blue-600 text-xs'>
                        <Link to={`/comment/all/${id}`}>
                            {comments.length < 3 ? "" : `See More ${comments.length - 3} Comments...`}
                        </Link>
                    </div>


                    <AddComment setComments={setComments} />
                    <Social />

                </div>
            </div>

        </>
    )
}

export default CommentSection