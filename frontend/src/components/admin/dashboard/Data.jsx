import React, { useMemo } from 'react';
import { assets } from '../../../assets/QuickBlog-Assets/assets';
import { useBlogs } from '../../../context/BlogProvider';
import { useAuth } from '../../../context/authcontext/AuthProvider';
import { Link } from 'react-router-dom';

function Data() {
    const { blogs, comments } = useBlogs();
    const { user } = useAuth();

    const currentUserId = user?.user?._id;

    // Get only the logged-in user's blogs
    const userBlogs = useMemo(() => {
        if (!currentUserId || !blogs?.length) return [];

        return blogs.filter((blog) => {
            const authorId = blog?.author?._id || blog?.author;
            return String(authorId) === String(currentUserId);
        });
    }, [blogs, currentUserId]);

    // Get only the logged-in user's drafts
    const drafts = useMemo(() => {
        return userBlogs.filter((blog) => blog?.publish === false);
    }, [userBlogs]);

    return (
        <>
            <div className='flex flex-wrap gap-3 w-full text-xs'>

                <Link
                    to="/admin/bloglists"
                    className='w-[180px] flex items-center gap-4 bg-white pl-5 text-sm rounded-lg border border-gray-200 shadow-sm h-17 cursor-pointer hover:scale-105 transition-all'
                >
                    <img
                        src={assets.dashboard_icon_1}
                        alt="Blogs"
                        style={{ width: "50px" }}
                    />
                    <div>
                        <h3 className='font-bold'>{userBlogs.length}</h3>
                        <div className='text-gray-600 text-xs'>Blogs</div>
                    </div>
                </Link>

                <Link
                    to="/admin/comments"
                    className='w-[180px] flex items-center gap-4 bg-white pl-5 h-17 rounded-lg border border-gray-200 shadow-sm cursor-pointer hover:scale-105 transition-all'
                >
                    <img
                        src={assets.dashboard_icon_2}
                        alt="Comments"
                        style={{ width: "50px" }}
                    />
                    <div>
                        <h3 className='font-bold'>{comments?.length || 0}</h3>
                        <div className='text-gray-600'>Comments</div>
                    </div>
                </Link>

                <div>
                    <div className='w-[180px] flex items-center gap-4 bg-white p-5 h-17 rounded-lg border border-gray-200 shadow-sm cursor-pointer hover:scale-105 transition-all'>
                        <img
                            src={assets.dashboard_icon_3}
                            alt="Drafts"
                            style={{ width: "50px" }}
                        />
                        <div>
                            <h3 className='font-bold'>{drafts.length}</h3>
                            <div className='text-gray-600'>Drafts</div>
                        </div>
                    </div>
                </div>

            </div>
        </>
    );
}

export default Data;