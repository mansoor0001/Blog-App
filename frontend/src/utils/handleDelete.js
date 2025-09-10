import React, { useEffect } from 'react'
import axios from "axios"
import toast from 'react-hot-toast';

const handleDelete = async (blogId, accessId) => {
    const API_URL = "http://localhost:8000/api"
    try {
        const config = {
            headers: {
                "Content-Type": "Application/json",
                "Authorization": `Bearer ${accessId}`
            }
        }
        const { data } = await axios.post(`${API_URL}/blog/delete`, { blogId }, config);
        if (data) {
            toast.success("Blog deleted successfully");
        }


    } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong, please try again later");
        console.log("Something went wrong at deleting blogs :", error);

    }
}

export default handleDelete