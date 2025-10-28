import React from 'react'
import { Link, Outlet } from 'react-router-dom';
function Notification(){
    return(
        <div>
        <h1>Notification</h1>
        <Link to="/home">Home</Link>
        </div>
    )
}
<Outlet/>
export default Notification;