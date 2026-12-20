
import api from "./api";
import toast from "react-hot-toast";

export const addComment = async (name, comment, id) => {
  try {
    if (!name?.trim() || !comment?.trim()) {
      toast.error("Please enter your name and comment.");
      return null;
    }

    const { data } = await api.post(
      `/comment/add/${id}`,
      {
        name: name.trim(),
        comment: comment.trim(),
      }
    );

    if (data) {
      toast.success("Comment added successfully");
      return data;
    }

    return null;
  } catch (error) {
    console.error("Error adding comment:", error);
    toast.error(
      error?.response?.data?.message ||
      "Unable to add comment."
    );
    return null;
  }
};
