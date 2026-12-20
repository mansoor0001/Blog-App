
import React from "react";
import { assets } from "../../../assets/QuickBlog-Assets/assets";
import { useBlogs } from "../../../context/BlogProvider";
import { IoIosClose } from "react-icons/io";
import { useAuth } from "../../../context/authcontext/AuthProvider";
import api from "../../../utils/api";
import handleDelete from "../../../utils/handleDelete";
import toast from "react-hot-toast";

function LatestBlogs({ title }) {
  const { blogs, setBlogs } = useBlogs();
  const { user } = useAuth();

  const userId = user?.user?._id;
  const accessId = user?.access;

  const userBlogs = (blogs || []).filter((blog) => {
    if (!userId) return false;
    const authorId = blog?.author?._id || blog?.author;
    return String(authorId) === String(userId);
  });

  const handleBlogDelete = async (blogId) => {
    const result = await handleDelete(blogId, accessId);

    if (result) {
      setBlogs((prev) =>
        prev.filter((blog) => String(blog._id) !== String(blogId))
      );
    }
  };

  const handlePublish = async (blogId, status) => {
    try {
      const { data } = await api.post(
        "/blog/publish",
        { blogId, status },
        {
          headers: {
            Authorization: `Bearer ${accessId}`,
          },
        }
      );

      if (data?.success) {
        setBlogs((prev) =>
          prev.map((blog) =>
            String(blog._id) === String(blogId)
              ? { ...blog, publish: status }
              : blog
          )
        );

        toast.success(
          status
            ? "Blog Published Successfully"
            : "Blog Unpublished Successfully"
        );
      } else {
        toast.error(data?.message || "Unable to update blog status.");
      }
    } catch (error) {
      console.error("Publish error:", error);
      toast.error(
        error?.response?.data?.message ||
        "Failed to perform action."
      );
    }
  };

  return (
    <div className="w-[90vw] md:w-[600px] lg:w-[800px]">
      <div>
        <div className="flex items-center gap-2 mt-5 ml-4">
          {title === "All Blogs" ? "" : (
            <img src={assets.dashboard_icon_4} alt="Dashboard" />
          )}

          <div className="text-gray-600 text-sm">{title}</div>
        </div>

        <div
          id="scroll"
          className={`mt-5 ${title === "All Blogs" ? "h-[80vh]" : ""} overflow-y-auto bg-white rounded-xl`}
          style={{
            maxHeight: title === "All Blogs" ? "70vh" : "60vh",
          }}
        >
          <table className="text-xs w-full">
            <thead className="sticky top-0 bg-white z-10">
              <tr className="border-b border-gray-300">
                <th>#</th>
                <th>BLOG TITLE</th>
                <th>DATE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
                <th>DELETE</th>
              </tr>
            </thead>

            <tbody>
              {userBlogs.length > 0 ? (
                userBlogs.map((blog, idx) => (
                  <tr
                    key={blog._id}
                    className="text-gray-600 text-start border-b border-gray-300 hover:bg-gray-50"
                  >
                    <td className="font-semibold">{idx + 1}</td>
                    <td>{blog?.title}</td>

                    <td>
                      {new Date(blog?.createdAt).toLocaleDateString("en-US", {
                        weekday: "short",
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      }).replaceAll("/", "-").replaceAll(",", "")}
                    </td>

                    <td>
                      {blog?.publish ? (
                        <span className="text-green-600">Published</span>
                      ) : (
                        <span className="text-red-600">Unpublished</span>
                      )}
                    </td>

                    <td>
                      <span
                        onClick={() => handlePublish(blog?._id, !blog?.publish)}
                        className="flex cursor-pointer"
                      >
                        {blog?.publish ? (
                          <span className="border p-2 rounded-lg w-20 text-center hover:bg-red-500 hover:text-white transition-all">
                            Unpublish
                          </span>
                        ) : (
                          <span className="border p-2 rounded-lg w-20 text-center hover:bg-green-500 hover:text-white transition-all">
                            Publish
                          </span>
                        )}
                      </span>
                    </td>

                    <td className="text-center">
                      <button
                        type="button"
                        onClick={() => handleBlogDelete(blog?._id)}
                        className="p-1 rounded-full hover:bg-red-500 hover:text-white transition-all"
                        title="Delete blog"
                      >
                        <IoIosClose size={25} className="cursor-pointer" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-gray-500">
                    No blogs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default LatestBlogs;
