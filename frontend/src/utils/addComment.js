import axios from "axios";
import toast from "react-hot-toast";
import { getCommentsById } from "./getCommentsById";

export const addComment = async (name, comment,id) => {
    const API_URL = "http://localhost:8000/api"
    console.log(id);

    try {
        const config = {
            headers : {
                "Content-Type" : "Application/json"
            }
        }
        const { data } = await axios.post(`${API_URL}/comment/add/${id}`,{name,comment},config)
        if(data) {
            console.log("succesfully added the comment :",data);
            return data;
        }


    } catch (error) {
        toast.error(error?.response?.data?.message || "Server busy, please try again later");
        console.log("Something went wrong at while adding the comment at addComment.js :",error);
        
    }
}