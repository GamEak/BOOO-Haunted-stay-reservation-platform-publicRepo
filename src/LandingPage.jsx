export function LandingPage(){
    return(
        <>
        <body className="font-[Montserrat]">
            {/* Navbar */}
            <div className="m-[1.5rem] flex justify-between items-center sm:mx-[10rem]">
                <a href=""><h2 className="font-[Inter] text-[2.5rem] font-extrabold">BOOO!</h2></a>
                <ul className="hidden sm:flex gap-[1.5rem] font-bold">
                    <li><a href="">Home</a></li>
                    <li><a href="">Location</a></li>
                    <li><a href="">Community</a></li>
                    <li><a href="">Support</a></li>
                </ul>
                <div className="flex gap-[0.5rem]">
                    <button><img className="w-[1.5rem] h-[1.5rem] sm:hidden" src="/public/hamburger-menu.png" alt="" /></button>
                    <span>|</span>
                    <a className="font-bold" href="">Login</a>
                </div>
            </div>

            {/* Section1 */}
            {/* HeroImg */}
            <img className="h-[30rem] object-cover object-left sm:h-auto" src="/public/fairmont-banff-springs-hotel.webp" alt="Fairmont Banff Springs Hotel" />

            {/* Section2 */}
            <h1 className="m-[3rem] mx-auto w-[17.75rem] text-[1.75rem] font-extrabold text-center sm:my-[6rem] sm:mx-[10rem] sm:w-[35.5rem] sm:text-[3.5rem] sm:text-left ">Stay Overnight in a Haunted House... If You Dare.</h1>
            {/* LocationCard */}
            {/* 1 */}
            <div>
                <img src="/public/oxford-castle&prison.jpg" alt="Oxford Castle & Prison" />
                <div>
                    <h2>ENGLAND</h2>
                    <h2>Oxford Castle & Prison</h2>
                </div>
            </div>
            {/* 2 */}
            {/* 3 */}

            {/* Section3 */}
            <h2>Community</h2>
            <p>oribus reiciendis quo pariatur dolorem quaerat, tenetur, eligendi maiores cum veniam sapiente cupiditate, illum eum molestiae facilis explicabo animi. delectus suscipit doloribus reiciendis quo pariatur</p>
            {/* CommunityCard */}
            {/* 1 */}
            <div>
                <h2>ENGLAND</h2>
                <h2>Oxford Castle & Prison</h2>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Repudiandae delectus suscipit doloribus reiciendis quo pariatur dolorem quaerat, tenetur, eligendi maiores cum veniam sapiente cupiditate, illum eum molestiae facilis explicabo animi. delectus suscipit doloribus reiciendis quo pariatur dolorem quaectus suscipit doloribus reiciendis quo pariatur dolorem quaerat, tenetur, eligendi maiores cum veniam sapiente cupiditate, illum</p>
                <a href="">See more</a>
                <div>
                    <img src="" alt="" />
                    <p>Meniam Kapiente</p>
                    <p>Jul 23, 2025</p>
                </div>
            </div>
            {/* 2 */}
            {/* 3 */}

            {/* Section4 */}
            <hr />
            <p>© 2025 BOOO!.com</p>
        </body>
        </>
    )
}