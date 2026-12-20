
import api from "./api";

export const getUserComments = async (user) => {
  try {
    if (!user?.access) {
      return [];
    }

    const { data } = await api.get("/comment/usercomments", {
      headers: {
        Authorization: `Bearer ${user.access}`,
      },
    });

    return data?.allComments || [];
  } catch (error) {
    console.error("Error fetching user comments:", error);
    return [];
  }
};
