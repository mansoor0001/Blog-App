
import api from "./api";
import toast from "react-hot-toast";

export const deleteComment = async (commentId) => {
  try {
    const { data } = await api.post("/comment/delete", {
      commentId,
    });

    if (data) {
      toast.success("Comment deleted successfully");
    }

    return data;
  } catch (error) {
    console.error("Error deleting comment:", error);
    toast.error(
      error?.response?.data?.message ||
      "Unable to delete comment."
    );
    return null;
  }
};
