import React from 'react'
import { useEffect } from 'react'
import { useAuth } from '../../../context/authcontext/AuthProvider'
import { getUserComments } from '../../../utils/getUserComments';
import { useState } from 'react';
import { MdDelete } from "react-icons/md";
import { deleteComment } from '../../../utils/deleteComment';
import toast from 'react-hot-toast';
import axios from 'axios';

function Comments() {
  const { user } = useAuth();
  const [allComments, setAllComments] = useState([]);
  const [filter, setFilter] = useState("all");

  const approveComment = async (isApprove, commentId) => {
    try {
      const API_URL = "http://localhost:8000/api";
      const config = {
        headers: {
          "Content-Type": "Application/json"
        }
      }
      const { data } = await axios.post(`${API_URL}/comment/approve`, { isApprove, commentId }, config);
      console.log(data.approvingComment);
      if (data) {
        setAllComments((prevComments) =>
          prevComments.map((comment) =>
            comment?._id === commentId ? { ...comment, isApprove: isApprove } : comment
          )
        )
        toast.success(`Comment ${isApprove ? "Approved" : "Unapproved"} Successfully`);
      }
    } catch (error) {
      toast.error("Something went wrong, please try again later");
      console.log("Something went wrong at approving comment.js :", error);

    }
  }

  const handleDelete = async (id) => {
    const data = await deleteComment(id);
    console.log(data);
    const updatedComments = allComments.filter((comment) => {
      return comment?._id !== id;
    })

    setAllComments(updatedComments);

  }

  const handleApproveFilter = () => {
    setFilter((prev) => (prev === "approved" ? "all" : "approved"));
  }

  const handleUnapproveFilter = () => {
    setFilter((prev) => (prev === "unapproved" ? "all" : "unapproved"));
  }

  const filteredComments = allComments.filter((comment) => {
    if (filter === 'approved') return comment?.isApprove === true;
    if (filter === 'unapproved') return comment?.isApprove === false;
    return true;
  });


  useEffect(() => {
    if (user && user?.access) {
      getUserComments(user).then((res) => {
        if (res) {
          setAllComments(res);
        }
      })
    }
  }, [user])

  return (
    <>
      <div className='px-5 mt-5 bgred-500 w-[90vw] md:w-[600px] lg:w-[850px] '>
        <div className='flex justify-between'>
          <div className='font-semibold text-sm'>Comments</div>
          <div className='flex gap-5 text-xs'>
            <div
              onClick={() => handleApproveFilter()}
              className={`border px-5 py-1 cursor-pointer hover:bg-blue-200 rounded-full ${filter === "approved" ? "bg-blue-200" : ""} `}>
              Approved
            </div>
            <div
              onClick={() => handleUnapproveFilter()}
              className={`border px-5 py-1 rounded-full cursor-pointer hover:bg-blue-200 ${filter === "unapproved" ? "bg-blue-200" : ""}`}>Not Approved</div>
          </div>
        </div>
        <div id="scroll" className='h-[70vh] mt-4 overflow-auto rounded-lg bg-white'>
          <table className='text-xs w-full bgwhite rounded-lg'>
            <thead className='sticky top-0 bg-white z-10'>
              <tr className=''>
                <th className=''>BlOG TITLE & COMMENT</th>
                <th>DATE</th>
                <th>ACTION</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {
                filteredComments && filteredComments.map((comment) => {
                  return <tr key={comment?._id} className='text-gray-600'>
                    <td className='flex flex-col w-[500px]'>
                      <span className=''>
                        <span className='font-semibold text-sm'>Blog </span>
                        <span className=''>: {comment?.blog?.title}</span>
                      </span>

                      <span className='mt-4'>
                        <span className=' font-semibold'>Name </span>
                        <span className=''>: {comment?.comment}</span>
                      </span>

                      <span className='mt-1'>
                        <span className='font-semibold'>Comment </span>
                        <span> : {comment?.comment}</span>
                      </span>
                    </td>
                    <td className='text-start h-[50px]'>
                      {

                        new Date(comment?.createdAt).toLocaleDateString('en-US', {
                          weekday: "short",
                          year: "numeric",
                          month: "short",
                          day: "numeric"
                        }).replaceAll("/", "-").replaceAll(",", "")
                      }
                    </td>
                    <td style={{ "width": "140px" }}>
                      {comment?.isApprove ?
                        <span
                          onClick={() => approveComment(!comment?.isApprove, comment?._id)}
                          className='bg-green-100 border text-green-600 px-4 py-1 rounded-full cursor-pointer hover:bg-green-200 transition-all'>Approved</span>
                        :
                        <span
                          onClick={() => approveComment(!comment?.isApprove, comment?._id)}
                          className='bg-red-100 text-red-600 border px-4 py-1 rounded-full cursor-pointer hover:bg-red-200 transition-all'>Unapproved</span>}
                    </td>
                    <td> <MdDelete
                      onClick={() => handleDelete(comment?._id)}
                      size={40} className='bg-red500 cursor-pointer p-2 rounded-full hover:bg-red-500 transition-all' /> </td>
                  </tr>
                })
              }
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default Comments