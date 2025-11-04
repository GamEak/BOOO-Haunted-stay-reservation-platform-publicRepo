import axios from "axios"
import { MoveLeft, MoveRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"

const Api="https://68996ee5fed141b96b9f7a90.mockapi.io/gameak/echoes"
// const Api="http://localhost:3001/echos"

export function EchoesCard(){
    const[echoes,setEchoes]=useState([])
    const[loading, setLoading]=useState(false)
    const scrollRef=useRef(null)

    // ดึงข้อมูล
    const fetchEchoes=async()=>{
        setLoading(true)
        try{
            const response=await axios.get(Api)
            setEchoes(response.data)
        } catch(error){
            alert("Failed to fetch echoes!")
        }
        setLoading(false)
    }

    useEffect(()=>{fetchEchoes()},[])

    // limit ตัวอักษรใน Review ไม่ต้องแสดงหมด
    /*
    const wordLimit=(content,limit)=>{
        const words=()=>{return content.split(" ")}
        if(words().length<=limit){return words().slice(0,limit).join("+")}
        return words().slice(0,limit).join("+")
    }
    */

    // renderScore เปลี่ยนคะแนนเป็น ⭐
    const renderScore=(score)=>{
        if(score===1){return "⭐"}
        else if(score===2){return "⭐⭐"}
        else if(score===3){return "⭐⭐⭐"}
        else if(score===4){return "⭐⭐⭐⭐"}
        else if(score===5){return "⭐⭐⭐⭐⭐"}
        else{return null}
        // return score // มี return ครบทุกกรณีแล้ว → ไม่ต้องใส่ return score ท้ายสุด
    }

    // Format Date
    const formatDate=(isoDate)=>{return(
        new Intl.DateTimeFormat("en-GB",{
            day: "2-digit",
            month: "short",
            year: "numeric"
        }).format(new Date(isoDate))
    )}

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
                {echoes.map((echo)=>(
                    <div className="w-[12.5rem] flex-shrink-0 rounded-xl shadow-[5px_5px_10px_rgba(0,0,0,0.25)] lg:w-[15.5rem]">
                        <div className="m-[1.25rem] flex flex-col gap-2.5 lg:m-[1.75rem]">
                            <h2 className="text-[1.25rem] font-extrabold lg:text-[1.75rem]">{echo.propertyCountry}</h2>
                            <h2 className="h-[3.75rem] font-bold lg:text-[1.25rem]">{echo.propertyName}</h2>
                            <p>Score: {renderScore(echo.score)}</p>
                            <p className="line-clamp-5">{echo.review}</p>
                            {/* <p className="break-words">{wordLimit(echo.review,10)}</p> */}
                            <Link to="#"><u>See more</u></Link> {/* <<<<<<<<<<<<<<link ไปหน้า comment นั้นๆ */}
                            <div className="pt-[2.5rem] flex gap-5">
                                <img src={echo.reviewerImage} alt={echo.reviewer} className="w-[3rem] h-[3rem] rounded-full" />
                                <div>
                                    <p>{echo.reviewer}</p>
                                    <p>{formatDate(echo.date)}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                <div className="py-20 px-[1.25rem] w-[12.5rem] flex flex-col justify-between flex-shrink-0 rounded-xl shadow-[5px_5px_10px_rgba(0,0,0,0.25)] lg:px-[1.75rem] lg:w-[15.5rem]">
                    <p className="w-[6.5rem] text-[1.25rem] font-extrabold lg:text-[1.75rem]">See all voice from our guests</p>
                    <Link to="/echoes" className="flex gap-2.5 font-bold cursor-pointer">CLICK<MoveRight strokeWidth={1} /></Link>
                </div>
            </div>
            <div className="m-[2.5rem] flex justify-between lg:mx-[10rem]">
                <button onClick={()=>{scroll("left")}} className="flex gap-2.5 font-bold cursor-pointer"><MoveLeft strokeWidth={1} />PREV</button>
                <button onClick={()=>{scroll("right")}} className="flex gap-2.5 font-bold cursor-pointer">NEXT<MoveRight strokeWidth={1} /></button>
            </div>
        </div>
    )
}