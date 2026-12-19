import { useEffect, useState } from "react"
import icon from "../assets/icon.png"
import user2 from "../assets/user.avif"
import sider from "../assets/footer3.png"
import sider1 from "../assets/footer2.png"
import "@fortawesome/fontawesome-free/css/all.min.css"
import { NavLink, Link } from "react-router-dom"
import { user } from "../context/user"
import { useContext } from 'react'




export default function Navbar() {
    const { Userinfo } = useContext(user)
    //console.log(Userinfo)

    const [sidemenu, setsidemenu] = useState(false)
    useEffect(() => {
        // console.log(sidemenu);
    }, [sidemenu])


    return (
        <>
            <div className="flex inset-0 justify-between items-center w-full lg:px-10 px-2 lg:relative sticky bg-[var(--background)] z-50 ">
                <div className="flex items-center">
                    <img src={icon} className="w-16" alt="icon is here" />
                    <h1 className="maintext">Bookly</h1>
                </div>
                <div className="lg:flex gap-5  hidden">
                    <NavLink to={'/'} className="mainbtn"><i className="fa-solid fa-house mx-2"></i>discover</NavLink>
                    <NavLink className="secondbtn"><i className="fa-solid fa-grip mx-2"></i>categories</NavLink>
                    <NavLink to={'/myfavourite'} className="secondbtn"><i className="fa-solid fa-bookmark mx-2"></i>my library</NavLink>
                </div>
                <div className="lg:block hidden">
                    <input className="px-32 py-2 rounded-lg" type="search" name="namesearch" placeholder="search for book" id="namesearch" />
                </div>
                <div className="lg:flex hidden gap-3 items-center">
                    <button><i className="fa-regular fa-bell text-xl"></i></button>
                    {Userinfo ? <h3>{Userinfo.username}</h3> : <Link to={'/login'} className="secondbtn">Log in</Link>}
                </div>
                <div className="lg:hidden">
                    <button className={sidemenu ? 'hidden' : 'block'} onClick={() => setsidemenu(!sidemenu)}>
                        <i className={`fa-solid fa-bars text-xl ${sidemenu ? 'hidden' : 'block'}`}></i>
                    </button>
                    <button className={!sidemenu ? 'hidden' : 'block'} onClick={() => setsidemenu(!sidemenu)}>
                        <i className={`fa-solid fa-close text-xl `}></i>
                    </button>
                </div>

            </div>


            {/* mobile side menu */}
            <div className={`sidemenu  ${sidemenu ? 'translate-x-0 right-5' : 'translate-x-full right-0'}`
            }>
                <div className="mx-4 ">
                    {Userinfo ? <div className="flex gap-2 items-center text-center justify-between">
                        <img src={user2} alt="" className="w-12  rounded-full" />
                        <div>
                            <h1 className="secondtext">hello {Userinfo.username}</h1>
                            <p className="thirdtext">welcome back</p>
                        </div>
                    </div> : <Link className="text-center py-3" to={'/login'} onClick={() => setsidemenu(false)}>Log in</Link>}
                    <hr />
                    <div className="m-2 pb-32">
                        <ul className="flex gap-2 flex-col capitalize text-gray-900">
                            <Link to={'/'} onClick={() => setsidemenu(false)}><i className="fa-solid fa-home mx-4"></i>home</Link>
                            <Link to={'/'} onClick={() => setsidemenu(false)}><i className="fa-solid fa-book mx-4"></i>my books</Link>
                            <Link to={'/myfavourite'} onClick={() => setsidemenu(false)}><i className="fa-solid fa-heart mx-4"></i>favourite</Link>
                            <Link to={'/'} onClick={() => setsidemenu(false)}><i className="fa-solid fa-gears mx-4"></i>catalogs</Link>
                            {Userinfo ? '' : <Link to={'/login'}><i className="fa-solid fa-door-open mx-4"></i>log in</Link>}
                        </ul>
                    </div>
                </div>
                <div className="absolute bottom-0 ">
                    <img src={sider} alt="" className="rounded-b-xl" />
                </div>
                <div className="absolute bottom-0 right-0">
                    <img src={sider1} className="w-32" alt="" />
                </div>
            </div>
        </>
    )
}
