import axios from "axios"
import { MoveLeft, MoveRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"

// const Api="https://68996ee5fed141b96b9f7a90.mockapi.io/gameak/destinations"
const Api="http://localhost:3001/destinations"

export function DestinationCard(){
    const[destinations, setDestinations]=useState([])
    const[loading, setLoading]=useState(false)
    const scrollRef=useRef(null)

    // ดึงข้อมูล
    const fetchDestinations=async()=>{
        setLoading(true)
        try{
            const response=await axios.get(Api)
            setDestinations(response.data)
        } catch(error){
            alert("Failed to fetch destinations!")
        }
        setLoading(false)
    }

    useEffect(()=>{fetchDestinations()},[])

    // URL Slug
    const slug=(text)=>{return text.toLowerCase().trim().split(" ").join("-")}

    // Scroll Left-Right
    const scroll=(direction)=>{
        if(scrollRef.current){
            if(direction==="left"){scrollRef.current.scrollBy(-100,0,"smooth")}
            else if(direction==="right"){scrollRef.current.scrollBy(100,0,"smooth")}
        }
    }

    return(
        <div>
            {loading? <h3>Loading⌛...</h3>:null}
            <div ref={scrollRef} className="ml-[2.5rem] pb-[1rem] flex gap-5 overflow-x-hidden lg:ml-[10rem]">
                {destinations.map((destination)=>(
                    <Link key={destination.id} to={`/destinations/${slug(destination.country)}/${slug(destination.name)}`} className="w-[12.5rem] flex-shrink-0 rounded-xl shadow-[5px_5px_10px_rgba(0,0,0,0.25)] lg:w-[15.5rem]">
                        <img src={destination.images[0]} alt={destination.name} className="w-[12.5rem] h-[12.5rem] object-cover object-center rounded-t-xl lg:w-[15.5rem] lg:h-[15.5rem]" />
                        <div className="m-[1.25rem] lg:m-[1.75rem]">
                            <h2 className="text-[1.25rem] font-extrabold lg:text-[1.75rem]">{destination.country}</h2>
                            <p className="pt-[0.25rem]">Level: {destination.level}</p>
                            <h2 className="pt-[0.25rem] font-bold lg:text-[1.25rem]">{destination.name}</h2>
                        </div>
                    </Link>
                ))}
            </div>
            <div className="m-[2.5rem] flex justify-between lg:mx-[10rem]">
                <button onClick={()=>{scroll("left")}} className="flex gap-2.5 font-bold cursor-pointer"><MoveLeft strokeWidth={1} />PREV</button>
                <button onClick={()=>{scroll("right")}} className="flex gap-2.5 font-bold cursor-pointer">NEXT<MoveRight strokeWidth={1} /></button>
            </div>
        </div>
    )
}