import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import SingleBlog from './pages/SingleBlog'
import AllComments from './components/singleblog/AllComments'
import Login from './components/auth/Login'
import AdminPanel from './pages/AdminPanel'
import Dashboard from './components/admin/dashboard/Dashboard'
import BlogList from './components/admin/bloglist/BlogList'
import Comments from './components/admin/comments/Comments'
import AddBlog from './components/admin/addblogs/AddBlog'
import { useAuth } from './context/authcontext/AuthProvider'
import PrivateRoute from './components/auth/PrivateRoute'
import PublicRoute from './components/auth/PublicRoute'

function App() {
  const { user } = useAuth();
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path="/blog/:id" element={<SingleBlog />} />
        <Route path='/comment/all/:id' element={<AllComments />} />
        <Route element={<PublicRoute />}>
          <Route path="/admin/login" element={<Login />} />
        </Route>


        <Route path='/admin' element={<PrivateRoute />}>
          <Route element={<AdminPanel />}>
            <Route path='dashboard' element={<Dashboard />} />
            <Route path='addblogs' element={<AddBlog />} />
            <Route path='bloglists' element={<BlogList />} />
            <Route path='comments' element={<Comments />} />
          </Route>
        </Route>


      </Routes>

    </>
  )
}

export default App
