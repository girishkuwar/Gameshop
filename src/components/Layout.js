import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

const Layout = () => {
  return (
    <div className="site-layout">
      <Header />
      <div className="site-layout-content">
        <Outlet />
      </div>
      <Footer />
    </div>
  )
}

export default Layout
