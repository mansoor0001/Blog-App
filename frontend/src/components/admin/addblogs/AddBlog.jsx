
import React, { useRef, useState } from "react";
import { assets, blogCategories } from "../../../assets/QuickBlog-Assets/assets";
import { Editor } from "@tinymce/tinymce-react";
import toast from "react-hot-toast";
import api from "../../../utils/api";
import { useAuth } from "../../../context/authcontext/AuthProvider";
import { useBlogs } from "../../../context/BlogProvider";

function AddBlog() {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState(false);
  const [previewImg, setPreviewImg] = useState("");
  const [loading, setLoading] = useState(false);
  const [genloading, setGenLoading] = useState(false);

  const { user } = useAuth();
  const { setBlogs } = useBlogs();
  const fileInputRef = useRef(null);

  const generateText = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Please enter a blog title first");
      return;
    }

    try {
      setGenLoading(true);

      const { data } = await api.post(
        "/blog/generate",
        { title: title.trim() },
        {
          headers: {
            Authorization: `Bearer ${user?.access}`,
          },
        }
      );

      if (!data?.success || !data?.content) {
        throw new Error(data?.message || "Unable to generate blog content");
      }

      setDescription(data.content);
      toast.success("Blog generated successfully!");
    } catch (error) {
      console.error("Blog generation error:", error);
      toast.error(
        error?.response?.data?.message ||
        error.message ||
        "Failed to generate content"
      );
    } finally {
      setGenLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];

    if (selectedFile) {
      setFile(selectedFile);
      setPreviewImg(URL.createObjectURL(selectedFile));
      toast.success("File uploaded successfully");
    }
  };

  const isDescriptionEmpty = (html = "") => {
    const strippedText = html
      .replace(/<[^>]*>/g, "")
      .replace(/&nbsp;/g, "")
      .trim();

    return strippedText === "";
  };

  const handelSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !category) {
      toast.error("Please fill the required details");
      return;
    }

    if (isDescriptionEmpty(description)) {
      toast.error("Description cannot be empty");
      return;
    }

    if (!user?.access) {
      toast.error("Please login again");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("subtitle", subtitle);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("publish", status);

      if (file) {
        formData.append("thumbnail", file);
      }

      const { data } = await api.post("/blog/create", formData, {
        headers: {
          Authorization: `Bearer ${user.access}`,
        },
      });

      if (!data?.success) {
        throw new Error(data?.message || "Blog creation failed");
      }

      const newBlog =
        data?.blog ||
        data?.createBlog ||
        data?.newBlog ||
        data?.data?.blog;

      if (!newBlog?._id) {
        console.error("Create blog response:", data);
        throw new Error(
          "Blog was created, but the API did not return the created blog."
        );
      }

      setBlogs((prevBlogs) => [
        newBlog,
        ...(prevBlogs || []).filter(
          (blog) => String(blog._id) !== String(newBlog._id)
        ),
      ]);

      toast.success("Blog added successfully");

      setFile(null);
      setPreviewImg("");
      setTitle("");
      setSubtitle("");
      setDescription("");
      setCategory("");
      setStatus(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error("Create blog error:", error);
      toast.error(
        error?.response?.data?.message ||
        error.message ||
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      id="scroll"
      className="bg-white m-2 mt-5 w-[90vw] md:w-[600px] h-[80vh] overflow-y-auto text-xs rounded-xl"
    >
      <div className="p-7">
        <form onSubmit={handelSubmit} className="space-y-3 w-[90%]">
          <div>
            <label htmlFor="thumbnail">
              Upload thumbnail
              <img
                src={previewImg || assets?.upload_area}
                alt="Thumbnail preview"
                className="mt-2"
                style={{ width: "100px" }}
              />
            </label>

            <input
              onChange={handleFileChange}
              type="file"
              name="thumbnail"
              id="thumbnail"
              accept="image/*"
              hidden
              disabled={loading}
              ref={fileInputRef}
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="title">Blog Title</label>
            <input
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              type="text"
              id="title"
              placeholder="Type here"
              className="border border-gray-300 p-2 rounded-md mt-1"
              disabled={loading}
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="subtitle">Sub Title</label>
            <input
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              type="text"
              id="subtitle"
              placeholder="Type here"
              className="border border-gray-300 p-2 rounded-md mt-2"
              disabled={loading}
            />
          </div>

          <div className="space-y-2 relative">
            <label htmlFor="description">Blog Description</label>

            <button
              type="button"
              disabled={genloading || loading}
              onClick={generateText}
              className={`absolute right-3 bottom-6 z-30 text-xs px-3 py-1 rounded-md text-white ${
                genloading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gray-600 hover:bg-gray-500 cursor-pointer"
              }`}
            >
              {genloading ? "Generating..." : "Generate with AI"}
            </button>

            {genloading && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-white bg-opacity-60 backdrop-blur-sm">
                <div className="flex flex-col items-center">
                  <div className="h-6 w-6 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                  <p className="text-sm text-gray-600 mt-2">Generating...</p>
                </div>
              </div>
            )}

            <Editor
              disabled={genloading || loading}
              value={description}
              onEditorChange={(content) => setDescription(content)}
              apiKey="uo0zjqf0nozjezveswwji6eqj7lphf1elzwdfvdmtvzslxeg"
              id="description"
              init={{
                height: 300,
                menubar: false,
                plugins: ["lists link image preview", "code"],
                toolbar:
                  "undo redo | formatselect | bold italic underline | alignleft aligncenter alignright | bullist numlist | code",
                content_style: "body { font-size: 12px; }",
              }}
            />
          </div>

          <div className="space-y-2">
            <div className="flex flex-col">
              <label htmlFor="category" className="mb-2">
                Blog Category
              </label>

              <select
                disabled={loading}
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                id="category"
                className="w-45 border border-gray-300 rounded-sm p-2"
              >
                <option value="" disabled>
                  Select Category
                </option>

                {blogCategories?.map((item, idx) => (
                  <option value={item} key={idx}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-x-2 flex items-center">
              <label htmlFor="status">Publish Now</label>
              <input
                disabled={loading}
                checked={status}
                onChange={(e) => setStatus(e.target.checked)}
                type="checkbox"
                id="status"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`h-9 p-2 rounded-md w-[180px] flex justify-center items-center ${
                loading
                  ? "bg-gray-400 text-white"
                  : "bg-blue-600 text-white hover:bg-blue-500 cursor-pointer"
              }`}
            >
              {loading ? "Adding Blog..." : "Add Blog"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddBlog;
