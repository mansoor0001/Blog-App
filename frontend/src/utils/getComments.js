
import api from "./api";

export const getComments = async (accessToken) => {
  try {
    if (!accessToken) {
      console.error("Access token missing. Cannot fetch comments.");
      return [];
    }

    const { data } = await api.get("/comment/all", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return data?.allComments || [];
  } catch (error) {
    console.error(
      "Error fetching comments:",
      error.response?.data || error.message
    );

    return [];
  }
};
