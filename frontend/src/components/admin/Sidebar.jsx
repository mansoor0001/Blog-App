import React, { useState } from 'react'
import { admin_data, assets } from '../../assets/QuickBlog-Assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { RxHamburgerMenu } from "react-icons/rx";
import { IoIosClose } from "react-icons/io";

function Sidebar() {
    const [hidden, setHidden] = useState(true);
    return (
        <>
            <div
                onClick={() => setHidden(!hidden)}
                className={`ml-3 mt-1 fixed ${hidden ? "" : "left-35"}  cursor-pointer p-1 rounded-md md:hidden hover:bg-blue-200 transition-all `}>
                {
                    !hidden ? <IoIosClose size={25} /> :
                        <RxHamburgerMenu size={20} />
                }
            </div>
            <div className={`bggray-400 text-xs w-[200px] ${hidden ? "hidden" : ""}  md:block h-screen border-1 border-white border-r-gray-300`}>
                <div className='mt-4 w-[150px] md:w-full'>
                    {
                        admin_data.map((data, idx) => {
                            return <NavLink
                                onClick={() => setHidden(true)}
                                key={idx}
                                className={
                                    ({ isActive }) =>
                                        `flex items-center cursor-pointer gap-2 px-8 py-3 hover:bg-blue-50 transition-all border-r-4 border-white hover:border-r-blue-700  ${isActive ? "bg-blue-50 border-r-blue-700 " : ""} `}
                                to={`${data?.title.toLowerCase().replace(/\s+/g, '')}`}>


                                <img src={data.img} alt={data.img} style={{ width: "15px" }} />
                                <div>{data.title}</div>
                            </NavLink>
                        })
                    }

                </div>
            </div>
        </>
    )
}

export default Sidebar