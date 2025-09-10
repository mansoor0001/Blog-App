import React, { useEffect, useState } from 'react'
import Header from '../components/home/Header'
import { getBlogById } from '../utils/getBlogById'
import { useParams } from 'react-router-dom'
import CommentSection from '../components/singleblog/CommentSection'
import BlogDetails from '../components/singleblog/BlogDetails'
import Footer from '../components/home/Footer'

function SingleBlog() {
  const { id } = useParams();
  const [singleBlog,setsingleBlog] = useState();

  useEffect(() => {
    const fetchData = async () => {
      const blogDetails = await getBlogById(id);
      setsingleBlog(blogDetails)

    }
    fetchData();
  }, [])

  return (
    <>
      <div id='hoe' className='w-[80vw] mx-auto mb-10'>
        <Header />
        <BlogDetails singleBlog={singleBlog} />
        <CommentSection />
      </div>
        <Footer/>
    </>
  )
}

export default SingleBlog