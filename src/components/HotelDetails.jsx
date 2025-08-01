import useFetch from "../useFetch";

const HotelDetails = ({name})=>{
    const{data,loading,error} = useFetch(`http://localhost:4000/hotels/${name}`)
    // console.log(data);
    return(
        <div>
        {data ? (
            <div>
            <h1>{data.name}</h1>
            <p><strong>Location: </strong>{data.location}</p>
            <p><strong>Rating: </strong>{data.rating}</p>
            <p><strong>Price Range: </strong>{data.priceRange}</p>
        </div>

        ): loading && <p>Loading...</p> }
        </div>
    )
    
}

export default HotelDetails;