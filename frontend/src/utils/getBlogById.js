import axios from "axios";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";

export const getBlogById = async (id) => {

    const API_URL = "http://localhost:8000/api"
    try {
        const { data } = await axios.get(`${API_URL}/blog/${id}`);
        if (data) {
            return data?.blog;
        }

    } catch (error) {
        toast.error(error?.response?.data?.message || "Something went wrong, please try again later")
        console.log("Something went wrong at getBlogById :", error);

    }
}