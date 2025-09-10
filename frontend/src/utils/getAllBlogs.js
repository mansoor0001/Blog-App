import React, { useEffect } from 'react'
import axios from "axios"
import toast from 'react-hot-toast';

const getAllBlogs = async () => {
    const API_URL = "http://localhost:8000/api"
    try {

        const { data } = await axios.get(`${API_URL}/blog/all`);
        // console.log("data : ", data.blogs);
        return data.blogs ;
        

    } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong, please try again later");
        console.log("Something went wrong at fetching blogs :", error);

    }
}

export default getAllBlogs