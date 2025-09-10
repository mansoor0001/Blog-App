import React, { useContext, useEffect, useState } from 'react'
import { BlogContext } from './BlogContext'
import getAllBlogs from '../utils/getAllBlogs';
import toast, { Toaster } from 'react-hot-toast';

function BlogProvider({ children }) {
    const [blogs, setBlogs] = useState([]);
    const [filteredBlogs, setFilteredBlogs] = useState([]);
    const [comments,setComments] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const blogs = await getAllBlogs();
            setBlogs(blogs);
        }
        fetchData();

    }, [blogs])

    return (
        <BlogContext.Provider value={{ blogs, setBlogs, filteredBlogs, setFilteredBlogs,comments,setComments}} >
            {children}
        </ BlogContext.Provider>
    )
}

export const useBlogs = () => {
    return useContext(BlogContext);
}

export default BlogProvider