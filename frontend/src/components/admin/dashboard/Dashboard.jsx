
import React, { useEffect, useState } from "react";
import Data from "./Data";
import { getComments } from "../../../utils/getComments";
import { useAuth } from "../../../context/authcontext/AuthProvider";
import { useBlogs } from "../../../context/BlogProvider";
import LatestBlogs from "./LatestBlogs";

function Dashboard() {
  const [userComments, setUserComments] = useState([]);
  const { user } = useAuth();
  const { blogs, setComments } = useBlogs();
  const [userDrafts, setUserDrafts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      if (!user?.access) {
        setUserComments([]);
        return;
      }

      const allComments = await getComments(user.access);
      setUserComments(allComments || []);
    };

    fetchData();
  }, [user?.access]);

  useEffect(() => {
    const userId = user?.user?._id;

    if (!userId || !userComments) {
      setComments([]);
      return;
    }

    const filteredComments = userComments.filter((comment) => {
      const authorId =
        comment?.blog?.author?._id || comment?.blog?.author;

      return String(authorId) === String(userId);
    });

    setComments(filteredComments);
  }, [user, userComments, setComments]);

  useEffect(() => {
    const filteredDrafts = (blogs || []).filter((blog) => {
      return !blog?.publish;
    });

    setUserDrafts(filteredDrafts);
  }, [blogs]);

  return (
    <>
      <div className="pl-2 ml4 mt-5">
        <Data />
        <LatestBlogs title="Latest Blogs" />
      </div>
    </>
  );
}

export default Dashboard;
