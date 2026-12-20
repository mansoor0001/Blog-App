import React from 'react'
import { useNavigate } from 'react-router-dom'

function BlogDetails({ singleBlog }) {
  const navigate = useNavigate()

  return (
    <>
      <div className=''>
        <div className='w-full px-6 pt-6'>
          <button
            onClick={() => navigate('/')}
            className='flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium transition cursor-pointer'
          >
            <span className='text-xl cursor-pointer'>←</span>
            Back to Home
          </button>
        </div>

        <div>
          {
            singleBlog ?
              <div className=''>
                <div className='flex flex-col items-center mt-10 space-y-2 text-sm'>
                  <div className='text-xs text-purple-600'>
                    Published on {new Date(singleBlog.createdAt).toLocaleDateString('en-US', {
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    })}
                  </div>

                  <h1 className='text-2xl w-[70%] text-center font-semibold md:w-[400px] md:text-4xl'>
                    {singleBlog?.title}
                  </h1>

                  <h3 className='text-sm text-gray-700'>
                    {singleBlog?.subtitle}
                  </h3>

                  <h5 className='bg-purple-50 text-sm text-purple-600 rounded-full px-4 py-1 border border-gray-300'>
                    {singleBlog?.author?.email}
                  </h5>

                  <img
                    src={singleBlog?.thumbnail}
                    alt="thumbnail"
                    className='rounded-xl mt-5'
                    style={{ width: "80%" }}
                  />

                  <div
                    className="prose prose-lg max-w-none mt-6 w-[80%] text-sm"
                    dangerouslySetInnerHTML={{ __html: singleBlog?.description }}
                  ></div>
                </div>
              </div>
              :
              <div className='h-[80vh] flex justify-center items-center'>
                <div className='h-10 w-10 rounded-full border-[3px] border-t-white animate-[spin_0.7s_linear_infinite]'>
                </div>
              </div>
          }
        </div>
      </div>
    </>
  )
}

export default BlogDetails