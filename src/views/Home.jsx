import { DestinationCard } from "../components/DestinationCard";
import { EchoesCard } from "../components/EchoesCard";

export function Home(){
    return(
        <div>
            {/* Section1 */}
            {/* HeroImg */}
            <img className="h-[30rem] object-cover object-left lg:h-auto" src="/fairmont-banff-springs-hotel.webp" alt="Fairmont Banff Springs Hotel" />

            {/* Section2 */}
            <h1 className="m-[3rem] mx-auto w-[17.75rem] text-[1.75rem] font-extrabold text-center lg:my-[6rem] lg:mx-[10rem] lg:w-[35.5rem] lg:text-[3.5rem] lg:text-left">Stay Overnight in a Haunted House... If You Dare.</h1>
            {/* LocationCard */}
            <DestinationCard className="mb-[3rem]" />

            {/* Section3 */}
            <div className="m-[3rem] flex flex-col gap-5 lg:my-[6rem] lg:mx-[10rem] lg:flex-row lg:gap-20">
                <h2 className="text-[1.5rem] font-extrabold lg:text-[2.5rem]">Echoes</h2>
                <p>Every wall, corridor, and ancient castle holds stories that never fade. The sound of footsteps in the night, fleeting shadows, or whispers with no source—these are the whispers from those who stayed, experiences passed down by guests who have walked these haunted halls. Echoes is a space for their voices, where tales of mystery, thrill, and lingering spirits live on, waiting to be discovered.</p>
            </div>
            {/* EchoesCard */}
            <EchoesCard className="mb-[3rem]" />

            {/* Section4 */}
            <div className="m-[3rem] lg:my-[ุ6rem] lg:mx-[10rem]"></div>
            <hr />
            <p className="m-[3rem] font-bold lg:mx-[10rem]">© 2025 BOOO!.com</p>
        </div>
    )
}