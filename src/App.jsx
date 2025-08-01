import Hotels from "./components/Hotels"
import HotelDetails from "./components/HotelDetails"
import HotelForm from "./components/HotelForm"
function App() {
  return(
    <div>
      <HotelForm/>
      <Hotels/>
      <HotelDetails name="Lake View"/>
    </div>
  )
}

export default App
