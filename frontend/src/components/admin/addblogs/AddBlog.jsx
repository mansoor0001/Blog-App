import React, { useRef, useState } from 'react'
import { assets, blogCategories } from '../../../assets/QuickBlog-Assets/assets'
import { Editor } from '@tinymce/tinymce-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { useAuth } from '../../../context/authcontext/AuthProvider';

function AddBlog() {
  const [file, setFile] = useState();
  const [title, setTitle] = useState();
  const [subtitle, setSubtitle] = useState();
  const [description, setDescription] = useState();
  const [category, setCategory] = useState();
  const [status, setStatus] = useState(false);
  const [previewImg, setPreviewImg] = useState();
  const [loading, setLoading] = useState(false);
  const [genloading, setGenLoading] = useState(false);
  const { user } = useAuth();
  const fileInputRef = useRef(null);

  const generateText = async (e) => {
    e.preventDefault();
    if (!title) {
      toast.error("Title is required to generate Text with  AI");
      return;
    }
    const config = {
      headers: {
        "Content-Type": "Application/json",
        "Authorization": `Bearer ${user?.access}`
      }
    }
    try {
      setGenLoading(true);
      const API_URL = "http://localhost:8000/api"
      const { data } = await axios.post(`${API_URL}/blog/generate`, { title }, config);
      if (data) {
        setDescription(data?.content);
        console.log(data);
      }


    } catch (error) {
      console.log("Somehting went wronga t generateing text : ", error);

      toast.error("Something went wrong at generating the text");

    } finally {
      setGenLoading(false);
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPreviewImg(URL.createObjectURL(file));
      setFile(file);
      toast.success("File uploaded successfully")
      return;
    }
    toast.error("Thumbnail is mandatory");
    setLoading(false);
    return;

  }

  const isDescriptionEmpty = (html) => {
    const strippedText = html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, '').trim();
    return strippedText === '';
  };


  const handelSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const accessId = user?.access;

    if ([title, category].some((data) => !data || data.trim() === "")) {
      toast.error("Please fill the details");
      setLoading(false);
      return;
    }

    if (isDescriptionEmpty(description)) {
      toast.error("Description cannot be empty");
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("subtitle", subtitle);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("publish", status);

    if (file) {
      formData.append("thumbnail", file);
    }
    try {

      const API_URL = "http://localhost:8000/api"
      const config = {
        headers: {
          "Content-Type": "Application/json",
          "Authorization": `Bearer ${accessId}`
        }
      }
      const { data } = await axios.post(`${API_URL}/blog/create`, formData, config)
      console.log(data);
      if (data) {
        toast.success("Blog added successfully");
        setFile("");
        setPreviewImg("");
        setTitle("");
        setSubtitle("");
        setDescription("");
        setCategory("");
        setStatus(false);
      }

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong, please try again later")

    }
    finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div id='scroll' className='bg-white m-2 mt-5 w-[90vw] md:w-[600px] h-[80vh] overflow-y-auto  text-xs rounded-xl'>
        <div className='bggreen-500 w-[500px] p-7'>
          <form action="" className='space-y-3 w-[90%]'>
            <div>
              <label htmlFor="thumbnail" className=''>Upload thumbnail
                <img
                  src={previewImg || assets?.upload_area}
                  alt="file_upload_logo"
                  className='mt-2'
                  style={{width : "100px"}}
                />
              </label>
              <input
                onChange={handleFileChange}
                type="file"
                name="thumbnail"
                id="thumbnail"
                style={{ "display": "none"}}
                disabled={loading}
                ref={fileInputRef}
              />
            </div>
            <div className='flex flex-col'>

              <label htmlFor="title">Blog Title</label>
              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type="text"
                name="title"
                id="title"
                placeholder='Type here'
                className='border-1 border-gray-300 p-2 rounded-md mt-1'
                disabled={loading}
              />
            </div>
            <div className='flex flex-col'>
              <label htmlFor="subtitle">Sub Title</label>
              <input
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                type="text"
                name="subtitle"
                id="subtitle"
                placeholder='Type here'
                className='border-1 border-gray-300 p-2 rounded-md mt-2'
                disabled={loading}
              />
            </div>
            <div className='space-y-2 relative'>
              <label
                htmlFor="description"
                className='py'
              >Blog Description</label>
              {

                <button
                  disabled={genloading}
                  onClick={generateText}
                  className="absolute right-3 text-xs bottom-6 z-30 cursor-pointer hover:bg-gray-500 bg-gray-600 text-white px-3 py-1 rounded-md flex items-center justify-center gap-2"
                >
                  {genloading ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Generating...</span>
                    </>
                  ) : (
                    "Generate with AI"
                  )}
                </button>

              }
              {genloading && (
                <div className="absolute inset-0 z-20 flex items-center top-15 h-[75%] justify-center bg-white bg-opacity-60 backdrop-blur-sm">
                  <div className="flex flex-col items-center">
                    <div className="h-6 w-6 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm text-gray-600 mt-2">Generating...</p>
                  </div>
                </div>
              )}
              <Editor
                disabled={loading || genloading}
                value={description}
                onEditorChange={(content, editor) => setDescription(content)}
                apiKey="uo0zjqf0nozjezveswwji6eqj7lphf1elzwdfvdmtvzslxeg"
                id='description'
                init={{
                  height: 300,
                  menubar: false,
                  plugins: ['lists link image preview', 'code'],
                  toolbar:
                    'undo redo | formatselect | bold italic underline | alignleft aligncenter alignright | bullist numlist | code',
                    content_style: 'body { font-size: 12px; }'

                }}
              />
            </div>
            <div className='space-y-2'>

              <div className='flex flex-col'>
                <label htmlFor="category" className='mb-2'>Blog Category</label>

                <select
                  disabled={loading}
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  name=""
                  id="category"
                  defaultValue=""
                  className='w-45 border border-gray-300 rounded-sm p-2'
                >
                  <option value="" disabled hidden>Select Category</option>
                  {
                    blogCategories?.map((category, idx) => {
                      return <option
                        value={category}
                        key={idx}>
                        {category}
                      </option>
                    })
                  }
                </select>
              </div>
              <div className='space-x-2 flex items-center'>
                <label htmlFor="status">Publish Now</label>
                <input
                  disabled={loading}
                  value={status}
                  checked={status}
                  onChange={(e) => setStatus(!status)}
                  type="checkbox"
                  name=""
                  id=""
                  className='bg-red-500'
                />
              </div>
              <button
                type="submit"
                onClick={handelSubmit}
                disabled={loading}
                className={`${loading ? "bg-gray-400" : "bg-blue-600 text-white hover:bg-blue-500 cursor-pointer"} h-9 p-2 rounded-md w-[180px] flex justify-center items-center`}
              >
                {
                  loading ? <div className='h-5 w-5 border-3 border-t-gray-400 rounded-full animate-spin transition duration-75 linear'></div> : "Add Blog"
                }
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default AddBlog