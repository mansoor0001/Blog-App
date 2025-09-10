import axios from "axios";
import toast from "react-hot-toast";

export const getCommentsById = async (id) => {
    const API_URL = "http://localhost:8000/api";

    try {
        const { data } = await axios.get(`${API_URL}/comment/${id}`);
        if(data) return data?.comments;
        return "No Comments"
    } catch (error) {
        console.log("Something went wrong at getCommentsById :", error);

    }
}