import { AlignJustify, X } from "lucide-react"
import { useState } from "react"
import { Link, Outlet } from "react-router-dom"

export function Navbar(){
    const[menuOpen, setMenuOpen]=useState(false)
    return(
        <div>
            {/* Navbar */}
            <nav className="z-50 fixed w-full bg-white">
                <div className="m-[1.5rem] flex justify-between items-center lg:mx-[10rem]">
                <Link to="/"><h2 className="font-[Inter] text-[2.5rem] font-extrabold">BOOO!</h2></Link>
                <ul className="hidden lg:flex gap-[1.5rem] font-bold">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/destinations">Destinations</Link></li>
                    <li><Link to="/echoes">Echoes</Link></li>
                    <li><Link to="/support">Support</Link></li>
                </ul>
                <div className="relative flex gap-[0.5rem]">
                    <button onClick={()=>{setMenuOpen(!menuOpen)}} className="cursor-pointer lg:hidden"><AlignJustify strokeWidth={1} /></button>
                    {menuOpen ? <div>
                        <ul className="absolute top-[175%] right-[75%] flex flex-col border-1 bg-white p-[1rem] lg:hidden">
                            <div className="mb-2.5 flex justify-between items-center">
                                <Link to="/"><h2 className="font-[Inter] text-[1.5rem] font-extrabold">BOOO!</h2></Link>
                                <li><button onClick={()=>{setMenuOpen(false)}} className="pl-[5rem] cursor-pointer"><X strokeWidth={1} /></button></li>
                            </div>
                            <li className="p-1.5"><Link to="/" onClick={()=>{setMenuOpen(false)}}>Home</Link></li>
                            <hr />
                            <li className="p-1.5"><Link to="/destinations" onClick={()=>{setMenuOpen(false)}}>Destinations</Link></li>
                            <hr />
                            <li className="p-1.5"><Link to="/echoes" onClick={()=>{setMenuOpen(false)}}>Echoes</Link></li>
                            <hr />
                            <li className="p-1.5"><Link to="/support" onClick={()=>{setMenuOpen(false)}}>Support</Link></li>
                        </ul>
                    </div>:null}
                    <span>|</span>
                    <Link to="/login" className="font-bold">Login</Link>
                </div>
                </div>
            </nav>

            {/* Body */}
            <div className="pt-[6.75rem]"><Outlet /></div>
        </div>
    )
}
