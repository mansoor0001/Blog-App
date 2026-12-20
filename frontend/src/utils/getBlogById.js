
import api from "./api";
import toast from "react-hot-toast";

export const getBlogById = async (id) => {
  try {
    const { data } = await api.get(`/blog/${id}`);
    return data?.blog || null;
  } catch (error) {
    console.error("Error fetching blog:", error);
    toast.error(
      error?.response?.data?.message ||
      "Unable to fetch this blog."
    );
    return null;
  }
};
