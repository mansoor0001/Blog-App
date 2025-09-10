import React, { useEffect, useState } from 'react'
import { blogCategories } from '../../assets/QuickBlog-Assets/assets'
import { useBlogs } from '../../context/BlogProvider';
import toast from 'react-hot-toast';

function SearchSection() {
    const [category, setCategory] = useState("All");
    const [search, setSearch] = useState("");
    const { blogs, setFilteredBlogs } = useBlogs();

    useEffect(() => {
        if (category === "All") {
            setFilteredBlogs([])
        }
        const updatedBlogs = blogs.filter((blog) => blog.category === category);
        setFilteredBlogs(updatedBlogs);
    }, [category, blogs])

    const handleSearch = () => {
        if (search.length <= 0) return;
        const lowerSearch = search.toLowerCase();
        const updatedBlogs = blogs.filter((blog) => {

            return (blog?.title?.toLowerCase().includes(lowerSearch)
                ||
                blog?.category?.toLowerCase().includes(lowerSearch)
                ||
                blog?.subtitle?.toLowerCase().includes(lowerSearch)
                ||
                blog?.description?.toLowerCase().includes(lowerSearch));

        })
        console.log("handle Search :", updatedBlogs);
        if (updatedBlogs.length <= 0) {
            toast.error("No blogs found")
        }

        setFilteredBlogs(updatedBlogs);

    }



    return (
        <>
            <div className='bgred-400 flex justify-center items-center flex-col'>
                <div className='relative bgred-500 mt-4 w-[100%] sm:w-[450px]'>

                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        type="search"
                        name=""
                        placeholder='Search for blogs'
                        className='shadow-md text-xs px-3 py-3 w-full rounded-md outline-none border border-gray-200 '
                    />
                    <button
                        onClick={() => handleSearch()}
                        className='bg-blue-700 hover:bg-blue-600 text-white cursor-pointer px-4 py-1.5 rounded-md absolute right-2 top-2 text-xs'
                    >Search</button>
                </div>

                <div className='space-x-2 text-xs  mt-4'>
                    {
                        blogCategories.map((data, idx) => {
                            return <span
                                key={idx}
                                onClick={() => setCategory(data)}
                                className={`${category === data ? "bg-blue-700 text-white  px-3 py-0.5" : " px-3 py-0.5 "} cursor-pointer shadow-md rounded-full hover:bg-blue-700 hover:text-white transition-all`}>{data}</span>
                        })
                    }
                </div>
            </div>
        </>
    )
}

export default SearchSection