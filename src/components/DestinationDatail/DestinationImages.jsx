import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Api="https://68996ee5fed141b96b9f7a90.mockapi.io/gameak/destinations"
// const Api = "http://localhost:3001/destinations";

export function DestinationImages() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const { country, name } = useParams();
  const [current, setCurrent] = useState(0);

  // ดึงข้อมูล
  const fetchDestinations = async () => {
    setLoading(true);
    try {
      const response = await axios.get(Api);
      setDestinations(response.data);
    } catch (error) {
      alert("Failed to fetch destinations!");
    }
    setLoading(false);
  };

  useEffect(()=>{fetchDestinations()},[])

  // URL Slug
  const slug=(text)=>{return text.toLowerCase().trim().split(" ").join("-")}

  // filter หา Destination ที่กดคลิก
  const destination=destinations.find((hotel)=>{return slug(hotel.country)===country && slug(hotel.name)===name})

  // Auto Slide
  useEffect(()=>{
    if (!destination) return;
    const length = destination.images.length;
    const timer=setInterval(()=>{
        setCurrent((prev)=>{return (prev+1)%length})
    },3000)
    return()=>clearInterval(timer)
  },[destination])
  
  if(!destination){return <div>Destination not found.</div>}

  return (
    <div>
        {loading? <h3>Loading⌛...</h3>:null}
        <div className="mx-[1.5rem] flex justify-center items-center flex-wrap lg:mx-[5rem] border-0 ">
            <img src={destination.images[current]} alt={destination.name} className="w-full h-[12rem] object-cover object-center rounded-xl md:h-[24rem] lg:h-[40rem]" />
            <div></div>
        </div>
    </div>
  );
}
