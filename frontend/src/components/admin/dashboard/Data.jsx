import React, { useEffect, useState } from 'react'
import { assets } from '../../../assets/QuickBlog-Assets/assets'
import { useBlogs } from '../../../context/BlogProvider'
import { useAuth } from '../../../context/authcontext/AuthProvider';
import { Link } from 'react-router-dom';

function Data() {
    const { blogs, comments } = useBlogs();
    const { user } = useAuth();
    const [userBlogs, setUserBlogs] = useState([]);
    const [drafts, setDrafts] = useState();
    console.log("blogs :", blogs);


    useEffect(() => {
        if (user?.user?._id && blogs?.length) {
            const allBlogs = blogs.filter((blog) => {
                return user.user._id === blog?.author?._id?.toString();
            });
            setUserBlogs(allBlogs);
        }
    }, [user?.user?._id, blogs]);

    useEffect(() => {
        if (user?.user?._id && blogs?.length) {
            const allDrafts = blogs.filter((blog) => {
                return user.user._id === blog?.author?._id?.toString() && blog?.publish === false;
            });
            setDrafts(allDrafts);
        }
    }, [user?.user?._id, blogs]);



    return (
        <>
            <div className='flex flex-wrap gap-3 w-full  text-xs'>
                <Link
                    to="/admin/bloglists"
                    className='w-[180px] flex items-center gap-4 bg-white pl-5 text-sm rounded-lg border border-gray-200 shadow-sm h-17 cursor-pointer hover:scale-105 transition-all'>
                    <img
                        src={assets.dashboard_icon_1}
                        alt={assets.dashboard_icon_1}
                        style={{ width: "50px" }} />
                    <div>
                        <h3 className='font-bold'>{userBlogs?.length}</h3>
                        <div className='text-gray-600 text-xs'>Blogs</div>
                    </div>
                </Link>
                <Link
                    to="/admin/comments"
                    className='w-[180px] flex items-center gap-4 bg-white pl-5 h-17 rounded-lg border border-gray-200 shadow-sm cursor-pointer hover:scale-105 transition-all'>
                    <img
                        src={assets.dashboard_icon_2}
                        alt={assets.dashboard_icon_2}
                        style={{ width: "50px" }} />
                    <div>
                        <h3 className='font-bold'>{comments?.length}</h3>
                        <div className='text-gray-600'>Comments</div>
                    </div>
                </Link>
                <div>
                    <div className='w-[180px] flex items-center gap-4 bg-white p-5 h-17 rounded-lg border border-gray-200 shadow-sm cursor-pointer hover:scale-105 transition-all'>
                        <img
                            src={assets.dashboard_icon_3}
                            alt={assets.dashboard_icon_3}
                            style={{ width: "50px" }} />
                        <div>
                            <h3 className='font-bold'>{drafts?.length}</h3>
                            <div className='text-gray-600'>Drafts</div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default Data