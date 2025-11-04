import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown"

const Api="https://68996ee5fed141b96b9f7a90.mockapi.io/gameak/destinations"
// const Api = "http://localhost:3001/destinations";

export function DestinationDetail() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const { country, name } = useParams();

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

  // filter หา Destination ที่กดคลิก
  const destination=destinations.find((hotel)=>{return slug(hotel.country)===country && slug(hotel.name)===name})
  if(!destination){return <div>Destination not found.</div>}

  return (
    <div className="m-5 flex flex-col gap-10 lg:m-[5rem] lg:w-[60%]">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-[2rem] font-extrabold lg:text-[3rem]">{destination.name}</h1>
          <h2 className="text-[1.55rem] font-extrabold lg:text-[2rem]">{destination.country}</h2>
        </div>
        <p><ReactMarkdown components={
          {p:({node,...props})=>{
            if(node.position?.start.line===1){return <p {...props}className="mb-[1rem] text-[1.25rem] font-bold lg:text-[1.5rem]"></p>} return <p {...props} className="mb-[1rem]"></p>
          }}
        }>{destination.description}</ReactMarkdown></p>
    </div>
  );
}
