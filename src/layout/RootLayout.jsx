import React, { useEffect, useState } from 'react';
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
      {/* Fixed Topbar */}
      <Topbar />

      {/* Fixed Sidebar */}
      <Sidebar selectedTab={props.path} setsideBarstatus={setsideBarstatus} />


      {/* Main Content */}
      <main className={`p-7 duration-300 ${open ? "ml-80" : "ml-24"}`}>
        <Outlet />
      </main>
    </>
  )
}

export default RootLayout