import React from "react";
import { Link, useLocation } from "react-router-dom";

function NavMenu({ name, icons, link }) {
    const location = useLocation()
    const isActive = location.pathname === link

    return (
        <>
            <li className={`${isActive ? 'bg-[#e8eef8] border-b-2 border-[#007bff]' : ''} px-3 hover:bg-[#e8eef8] hover:`}><Link className="text-xl px-1 flex flex-col items-center py-2 text-black/70" to={link}>{icons} <span>{name}</span> </Link></li>
        </>
    )
}

export default NavMenu;