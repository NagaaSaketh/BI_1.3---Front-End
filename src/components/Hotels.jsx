import { useState } from "react";
import useFetch from "../useFetch";

const Hotels = ()=>{
    const [successMsg , setSuccessMsg] = useState("")
    const{data,loading,error} = useFetch("http://localhost:4000/hotels");
    // console.log(data);
    const handleDelete = async(hotelId)=>{
        try{
            const response = await fetch(`http://localhost:4000/hotels/${hotelId}`,
                {method:"DELETE"}
            )
            if(!response.ok){
                throw "Failed to delete hotel"
            }
            const data = response.json();
            if(data){
                setSuccessMsg("Hotel deleted sucessfully.")
                window.location.reload();
            }
        }catch(err){
            throw(err)
        }
    }
    return(
        <div>
            <h1>All Hotels</h1>
            {data ? (
                <ul>
                    {data.map((hotel)=>(
                        <li key={hotel._id}>{hotel.name} <button onClick={()=>handleDelete(hotel._id)} >Delete</button> </li>
                    ))}
                </ul>
            ):loading && <p>Loading...</p> }
            <p>{successMsg}</p>
        </div>
    )
    
}

export default Hotels