
import React, { useContext, useEffect, useState } from 'react'
import { BlogContext } from './BlogContext'
import getAllBlogs from '../utils/getAllBlogs';

function BlogProvider({ children }) {
    const [blogs, setBlogs] = useState([]);
    const [filteredBlogs, setFilteredBlogs] = useState([]);
    const [comments, setComments] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const allBlogs = await getAllBlogs();
                setBlogs(allBlogs || []);
            } catch (error) {
                console.error("Error fetching blogs:", error);
            }
        };

        fetchData();
    }, []);

    return (
        <BlogContext.Provider
            value={{
                blogs,
                setBlogs,
                filteredBlogs,
                setFilteredBlogs,
                comments,
                setComments
            }}
        >
            {children}
        </BlogContext.Provider>
    )
}

export const useBlogs = () => useContext(BlogContext);

export default BlogProvider;
