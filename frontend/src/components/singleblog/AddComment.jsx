import React, { useState } from 'react'
import { addComment } from '../../utils/addComment';
import { useParams } from 'react-router-dom';
import { getCommentsById } from '../../utils/getCommentsById';

function AddComment({ setComments }) {
    const [name, setName] = useState();
    const [comment, setComment] = useState();
    const { id } = useParams();

    const submitComment = async () => {
        const add = await addComment(name, comment, id);
        if (add) {
            setName("");
            setComment("");
            const comments = await getCommentsById(id);
            if (comments) {
                setComments(comments);
            }

        }
    }
    return (
        <>
            <div>
                <div className='flex flex-col gap-4 w-[100%] md:w-[500px] text-xs mt-20'>
                    <h3 className='font-semibold text-sm'>Add your comment</h3>
                    <input
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        type="text"
                        name=""
                        placeholder='Name'
                        className='border-2 border-gray-200 outline-none rounded-sm p-2'
                        required
                    />
                    <textarea
                        value={comment}
                        name=""
                        onChange={(e) => setComment(e.target.value)}
                        placeholder='Comment'
                        className='h-35 resizenone border-2 border-gray-200 outline-none rounded-sm p-2'
                        required
                    ></textarea>
                </div>
                <button
                    onClick={submitComment}
                    className='text-start bg-blue-700 hover:bg-blue-6d00 text-xs px-5 py-1 rounded-sm mt-2 text-white cursor-pointer'>
                    Submit
                </button>
            </div>
        </>
    )
}

export default AddComment