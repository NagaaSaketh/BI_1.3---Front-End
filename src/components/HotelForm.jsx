import { useState } from "react";

const HotelForm = () => {
  const [hotelData, setHotelData] = useState({
    name: "",
    category: "",
    location: "",
    rating: "",
    website: "",
    phoneNumber: "",
    checkInTime: "",
    checkOutTime: "",
    amenities: "",
    priceRange: "",
    reservationsNeeded: "",
    isParkingAvailable: "",
    isWifiAvailable: "",
    isPoolAvailable: "",
    isSpaAvailable: "",
    isRestaurantAvailable: "",
    photos: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setHotelData((prevValue) => ({
      ...prevValue,
      [name]:
        name === "rating" ? parseInt(value) : value,
    }));
  };

  const handleCheckboxes = (e) => {
    const { name,value,checked } = e.target;
    setHotelData((prevVal) => ({
      ...prevVal,
      [name]:
        name === "reservationsNeeded" ||
        name === "isParkingAvailable" ||
        name === "isWifiAvailable" ||
        name === "isPoolAvailable" ||
        name === "isSpaAvailable" ||
        name === "isRestaurantAvailable"
          ? value === "Yes" && checked == true
          : false
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try{
        const response = await fetch("http://localhost:4000/hotels",{
            method:"POST",
            headers:{
                "Content-Type" : "application/json",
            },
            body : JSON.stringify(hotelData)
        })
        if (!response.ok) {
        throw "Failed to add hotel.";
      }
      const data = await response.json();
      console.log("Added Hotel: ",data)
    }catch(err){
        console.log(err)
    }   
  };
   // console.log(hotelData.name)
    // console.log(hotelData.category)
    // console.log(hotelData.location)

    // console.log(hotelData.website)
    // console.log(hotelData.phoneNumber)
    // console.log(hotelData.checkInTime)
    // console.log(hotelData.checkOutTime)
    // console.log(hotelData.amenities)
    // console.log(hotelData.priceRange)
    // console.log(hotelData.reservationsNeeded)
    // console.log(hotelData.isParkingAvailable);
    // console.log(hotelData.isWifiAvailable);
    // console.log(hotelData.isPoolAvailable);
    // console.log(hotelData.isSpaAvailable);
    // console.log(hotelData.isRestaurantAvailable);
    // console.log(hotelData.photos);
  return (
    <div>
      <h1>Add New Hotel</h1>
      <form onSubmit={handleSubmit}>
        <label>Name: </label>
        <br />
        <input
          type="text"
          name="name"
          value={hotelData.name}
          onChange={handleChange}
        />{" "}
        <br /> <br />
        <label>Category: </label> <br /> <br />
        <select name="category" onChange={handleChange}>
          <option value="Budget">Budget</option>
          <option value="Mid-Range">Mid-Range</option>
          <option value="Luxury">Luxury</option>
          <option value="Boutique">Boutique</option>
          <option value="Resort">Resort</option>
          <option value="Other">Other</option>
        </select>{" "}
        <br /> <br />
        <label>Location: </label>
        <br />
        <input
          type="text"
          name="location"
          value={hotelData.location}
          onChange={handleChange}
        />{" "}
        <br /> <br />
        <label>Rating: </label>
        <br />
        <input
          type="number"
          name="rating"
          value={hotelData.rating}
          onChange={handleChange}
        />{" "}
        <br /> <br />
        <label>Website: </label>
        <br />
        <input
          type="text"
          name="website"
          value={hotelData.website}
          onChange={handleChange}
        />{" "}
        <br /> <br />
        <label>Phone Number: </label>
        <br />
        <input
          type="text"
          name="phoneNumber"
          value={hotelData.phoneNumber}
          onChange={handleChange}
        />{" "}
        <br /> <br />
        <label>Check-In Time: </label>
        <br />
        <input
          type="text"
          name="checkInTime"
          value={hotelData.checkInTime}
          onChange={handleChange}
        />{" "}
        <br /> <br />
        <label>Check-out Time: </label>
        <br />
        <input
          type="text"
          name="checkOutTime"
          value={hotelData.checkOutTime}
          onChange={handleChange}
        />{" "}
        <br /> <br />
        <label>Amenities: </label>
        <br />
        <input
          type="text"
          name="amenities"
          value={hotelData.amenities}
          onChange={handleChange}
        />{" "}
        <br /> <br />
        <label>Price Range: </label> <br /> <br />
        <select name="priceRange" onChange={handleChange}>
          <option value="$$ (11-30)">$$ (11-30)</option>
          <option value="$$$ (31-60)">$$$ (31-60)</option>
          <option value="$$$$ (61+)">$$$$ (61+)</option>
          <option value="Other">Other</option>
        </select>{" "}
        <br /> <br />
        <label>Reservations Needed: </label>
        <br />
        <input
          type="checkbox"
          name="reservationsNeeded"
          value="Yes"
          onChange={handleCheckboxes}
        />{" "}
        Yes
        <input
          type="checkbox"
          name="reservationsNeeded"
          value="No"
          onChange={handleCheckboxes}
        />{" "}
        No <br /> <br />
        <label>Parking Availability: </label>
        <br />
        <input
          type="checkbox"
          name="isParkingAvailable"
          value="Yes"
          onChange={handleCheckboxes}
        />{" "}
        Yes
        <input
          type="checkbox"
          name="isParkingAvailable"
          value="No"
          onChange={handleCheckboxes}
        />{" "}
        No <br /> <br />
        <label>Wifi Availability: </label>
        <br />
        <input
          type="checkbox"
          name="isWifiAvailable"
          value="Yes"
          onChange={handleCheckboxes}
        />{" "}
        Yes
        <input
          type="checkbox"
          name="isWifiAvailable"
          value="No"
          onChange={handleCheckboxes}
        />{" "}
        No <br /> <br />
        <label>Pool Availability: </label>
        <br />
        <input
          type="checkbox"
          name="isPoolAvailable"
          value="Yes"
          onChange={handleCheckboxes}
        />{" "}
        Yes
        <input
          type="checkbox"
          name="isPoolAvailable"
          value="No"
          onChange={handleCheckboxes}
        />{" "}
        No <br /> <br />
        <label>Spa Availability: </label>
        <br />
        <input
          type="checkbox"
          name="isSpaAvailable"
          value="Yes"
          onChange={handleCheckboxes}
        />{" "}
        Yes
        <input
          type="checkbox"
          name="isSpaAvailable"
          value="No"
          onChange={handleCheckboxes}
        />{" "}
        No <br /> <br />
        <label>Restaurant Availability: </label>
        <br />
        <input
          type="checkbox"
          name="isRestaurantAvailable"
          value="Yes"
          onChange={handleCheckboxes}
        />{" "}
        Yes
        <input
          type="checkbox"
          name="isRestaurantAvailable"
          value="No"
          onChange={handleCheckboxes}
        />{" "}
        No <br /> <br />
        <label>Photos: </label>
        <br />
        <input
          type="text"
          name="photos"
          value={hotelData.photos}
          onChange={handleChange}
        />{" "}
        <br /> <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default HotelForm;
