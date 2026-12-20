
import api from "./api";
import toast from "react-hot-toast";

const getAllBlogs = async () => {
  try {
    const { data } = await api.get("/blog/all");
    return data?.blogs || [];
  } catch (error) {
    console.error("Error fetching blogs:", error);
    toast.error(
      error?.response?.data?.message ||
      "Unable to fetch blogs. Please try again."
    );
    return [];
  }
};

export default getAllBlogs;
