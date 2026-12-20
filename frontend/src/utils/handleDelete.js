
import api from "./api";
import toast from "react-hot-toast";

const handleDelete = async (blogId, accessId) => {
  try {
    const { data } = await api.post(
      "/blog/delete",
      { blogId },
      {
        headers: {
          Authorization: `Bearer ${accessId}`,
        },
      }
    );

    if (data) {
      toast.success("Blog deleted successfully");
    }

    return data;
  } catch (error) {
    console.error("Error deleting blog:", error);
    toast.error(
      error?.response?.data?.message ||
      "Unable to delete blog."
    );
    return null;
  }
};

export default handleDelete;
