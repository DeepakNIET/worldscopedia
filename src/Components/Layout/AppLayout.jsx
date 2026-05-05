import React from 'react'
import Headers from '../UI/Headers'
import Footers from '../UI/Footers'
import { Outlet } from 'react-router-dom'

const AppLayout = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Headers/>
        <main style={{ flex: 1 }}>
            <Outlet/>
        </main>
        <Footers/>
    </div>
  )
}

export default AppLayout