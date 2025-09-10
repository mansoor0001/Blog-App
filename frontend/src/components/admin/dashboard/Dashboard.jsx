import React, { useEffect, useState } from 'react'
import Data from './Data'
import { getComments } from '../../../utils/getComments'
import { useAuth } from '../../../context/authcontext/AuthProvider';
import { useBlogs } from '../../../context/BlogProvider';
import LatestBlogs from './LatestBlogs';

function Dashboard() {
  const [userComments, setUserComments] = useState([]);
  const { user } = useAuth();
  const { blogs, setComments } = useBlogs();
  const [userDrafts, setUserDrafts] = useState([]);


  useEffect(() => {
    const fetchData = async () => {
      const allComments = await getComments();
      setUserComments(allComments);
    }
    fetchData();

  }, [])


  useEffect(() => {
    const userId = user?.user?._id;

    if (!userId || !userComments) return;

    const filteredComments = userComments.filter((comment) => {
      return String(comment?.blog?.author) === String(userId);
    });

    setComments(filteredComments);
  }, [user, userComments]);

  useEffect(() => {
    const filteredDrafts = blogs.filter((blog) => {
      return !blog?.publish;
    })
    setUserDrafts(filteredDrafts);
  }, [blogs])

  return (
    <>
      <div className='pl-2 ml4 mt-5'>
        <Data />
        <LatestBlogs title="Latest Blogs" />
      </div>
    </>
  )
}

export default Dashboard