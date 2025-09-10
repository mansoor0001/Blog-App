import axios from "axios";
import toast from "react-hot-toast";

export const deleteComment = async (commentId) => {
    try {
        console.log("CommentId : ",commentId);
        
        const API_URL = "http://localhost:8000/api";
        const config = {
            headers: {
                "Content-Type": "Application/json"
            }
        }
        const { data } = await axios.post(`${API_URL}/comment/delete`, { commentId }, config);
        if(data) {
            toast.success("Comment deleted Successfully");
        }
        console.log(data);


    } catch (error) {
        toast.error("Something went wrong, please try again later");
        console.log("Something went wrong at deleting comment at deleteComment.js :", error);

    }
}