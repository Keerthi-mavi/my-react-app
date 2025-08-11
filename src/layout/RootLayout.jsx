import React, { useEffect,useState } from 'react';
import { Outlet } from 'react-router-dom'
import Sidebar from '../Components/sidebar/sidebar'
import Topbar from '../Components/Topbar'

const RootLayout = (props) => {

  const [open, setOpen] = useState(true)

  const setsideBarstatus = (value) => {
    setOpen(value)
  }
  useEffect(() => {
    console.log("+++++++++++")
  }, []);

  return (
    <>
      <div className="container flex max-w-fit">
        <div className='bg-[#4a5466] h-screen'> <Sidebar className='' selectedTab={props.path} setsideBarstatus={setsideBarstatus}></Sidebar> </div>

        <div className='w-screen'>
          <Topbar/>
          <div className={`p-7 duration-300 ${open ? "ml-80 " : "ml-24"}`}>
            <Outlet />
          </div>
        </div>
      </div>
    </>
  )
}

export default RootLayout