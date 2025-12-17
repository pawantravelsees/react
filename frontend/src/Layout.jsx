import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from './components/NavBar'

function Layout() {
    return (
        <>
            <div className=''>
                <NavBar />

                <div className='container-fluid bg-[#2b6be0]'>
                    <main className="content">
                        <Outlet />
                    </main>
                    
                </div>
                
            </div>
        </>
    )
}

export default Layout