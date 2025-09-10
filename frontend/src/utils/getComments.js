import axios from "axios";
import toast from "react-hot-toast";

export const getComments = async (id) => {
    const API_URL = "http://localhost:8000/api";

    try {
        const { data } = await axios.get(`${API_URL}/comment/all`);
        if(data) return data?.allComments;
    } catch (error) {
        console.log("Something went wrong at getCommentsById :", error);

    }
}