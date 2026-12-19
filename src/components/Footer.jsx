import icon from "../assets/icon.png";
import footer1 from "../assets/footer1.png";
import footer2 from "../assets/footer2.png";
import footer5 from "../assets/footer5.png";


export default function Footer() {
    return (
        <>

            <div className=" footer relative overflow-hidden pt-20">
                <div className="grid lg:grid-cols-4 grid-cols-1 text-center py-3 justify-center items-center mx-5 ">
                    <div className="">
                        <div className="flex items-center">
                            <img src={icon} className="w-52" alt="" />
                            <h1>BOOKLY</h1>
                        </div>
                        <h1>Discover.Read.Grow</h1>
                        <p>Your favorite books, all in one place. Explore new worlds and expand your mind.</p>
                        <div className="flex gap-3 mb-5 justify-center">
                            <i className="fa-brands fa-facebook"></i>
                            <i className="fa-brands fa-instagram"></i>
                            <i className="fa-brands fa-tiktok"></i>
                            <i className="fa-brands fa-youtube"></i>
                            <i className="fa-brands fa-square-linkedin"></i>
                        </div>
                    </div>
                    <div className="grid lg:grid-cols-3 grid-cols-1 col-span-2 gap-5">
                        <div className=" ">
                            <h1 className="mb-5"><span><i className="fa-solid fa-link"></i></span>Quick Links</h1>
                            <ul className="footerlinks">
                                <li>Home <i className="fa-solid fa-angle-right"></i></li>
                                <li>About Us <i className="fa-solid fa-angle-right"></i></li>
                                <li>Contact Us <i className="fa-solid fa-angle-right"></i></li>
                                <li>Privcy Policy <i className="fa-solid fa-angle-right"></i></li>
                                <li>Terms Of Servcies <i className="fa-solid fa-angle-right"></i></li>
                            </ul>
                        </div>
                        <div className="">
                            <h1 className="mb-5"><span><i className="fa-solid fa-grip"></i></span>Categories</h1>
                            <ul className="footerlinks">
                                <li>Fiction <i className="fa-solid fa-angle-right"></i></li>
                                <li>Business <i className="fa-solid fa-angle-right"></i></li>
                                <li>Science <i className="fa-solid fa-angle-right"></i></li>
                                <li>History <i className="fa-solid fa-angle-right"></i></li>
                                <li>Design <i className="fa-solid fa-angle-right"></i></li>
                                <li>Literature <i className="fa-solid fa-angle-right"></i></li>
                            </ul>

                        </div>
                        <div className=" flex justify-center">
                            <div>
                                <h1 className="mb-5"><span><i className="fa-regular fa-envelope"></i></span>Newsletter</h1>
                                <p>Subscribe to get the latest books and updates.</p>
                                <div className="w-full flex justify-center pt-3">
                                    <input type="text" className="h-10 bg-white/30 border border-green-700 rounded-l-xl px-3" placeholder="enter your email" name="" id="" />
                                    <button className="bg-orange-300 px-5 h-10 rounded-r-lg"><i className="fa-solid fa-paper-plane"></i></button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="hidden lg:block">
                        <img src={footer2} alt="" />
                    </div>
                </div>
                <div className="flex flex-col text-center lg:flex-row items-center px-10 py-3 justify-between relative bg-green-900 border border-t-2 border-white text-white capitalize">
                    <h2><i className="fa-regular fa-copyright"></i>2026 BOOKLY.all rights reserved to MK For Web Solutions</h2>
                    <img src={footer5} alt="" className="w-52" />
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-1 bg-white"></div>
                        <h2>A Book is a dream you hold in your hands.</h2>
                        <div className="w-10 h-1 bg-white"></div>
                    </div>
                    <img src={footer1} className="absolute -right-24 rotate-6 -bottom-10 w-52 overflow-hidden" alt="" />
                </div>
            </div>

        </>
    )
}
