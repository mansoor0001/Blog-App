import axios from "axios"

export const getUserComments = async (user) => {
    try {
        const accessId = user?.access;
        
        const config = {
            headers: {
                "Authorization": `Bearer ${accessId}`
            }
        }
        const API_URL = "http://localhost:8000/api";

        const { data } = await axios.get(`${API_URL}/comment/usercomments`, config);
        if(data) {
            return data.allComments
        }


    } catch (error) {
        console.log("Something went wrong during fetching the usercomments.js :", error);

    }
}