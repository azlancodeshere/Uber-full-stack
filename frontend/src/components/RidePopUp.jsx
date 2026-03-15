import React, {useContext} from 'react'
import { UserDataContext } from '../context/UserContext'



const RidePopUp = (props) => {

   const { user } = useContext(UserDataContext)

  return (
    <div className='h-screen'>  
      <h5 onClick={()=>{
         props.setRidePopUpPanel(false)
       }} className='p-1 text-center w-full absolute top-0'><i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>
       <h3 className='text-2xl font-semibold mb-5 '>New Ride Availabel!</h3>
        <div className='flex items-center justify-between p-3 bg-yellow-400 rounded-lg mt-3'>
            <div className='flex items-center gap-3'>
                <img className='h-10 w-10 object-cover rounded-full' src="https://img.freepik.com/free-photo/lifestyle-beauty-fashion-people-emotions-concept-cheerful-cute-shy-asian-girl-cross-arms-chest-modest-pose-looking-away-as-laughing-smiling-silly-stand-white-background_1258-59330.jpg?semt=ais_rp_50_assets&w=740&q=80"   alt=""/>
                <h2 className='text-xl font-medium'> {user?.fullname?.firstname} {user?.fullname?.lastname || ""}</h2>
            </div>
            <h5 className='text-lg font-semibold'>2.5 km</h5>
        </div>
       <div className='flex gap-2 justify-between flex-col items-center'>   
        
        <div className='w-full mt-5'>
          <div className='flex items-center gap-5 p-3 border-b-2'>
             <i className=" text-lg ri-map-pin-user-fill"></i>
             <div>
                  <h3 className='text-lg font-medium'>562/11-A</h3>
                   <p className='text-sm -mt-1 text-gray-600'>{props.ride?.pickup}</p>       
             </div>
          </div>
          <div className='flex items-center gap-5 p-3 border-b-2'>
               <i className="text-lg ri-map-pin-2-fill"></i>
                        <div>
                            <h3 className='text-lg font-medium'>562/11-A</h3>
                            <p className='text-sm -mt-1 text-gray-600'>{props.ride?.destination}</p>
                        </div>
          </div>
          <div  className='flex items-center gap-5 p-3'>
              <i className="ri-currency-line"></i>
                        <div>
                            <h3 className='text-lg font-medium'>₹{props.ride?.fare}</h3>
                            <p className='text-sm -mt-1 text-gray-600'>Cash Cash</p>
                        </div>
                    </div>
        </div>


        <div className='flex mt-5 w-full items-center justify-between'>

             <button onClick={() => {
                   props.setRidePopUpPanel(false)
                    
                    }} 
                    className=' mt-1 bg-gray-300 text-gray-700 font-semibold p-3 px-10 rounded-lg'>Ignore</button>

        <button onClick={() => {
                   
                   props.setConfirmRidePopUpPanel(true)
                   props.confirmRide()
                    }} 
                    className=' bg-green-600 text-white font-semibold p-3 px-10 rounded-lg'>Accept</button>
      

             </div>
              </div>



    </div>
  )
}

export default RidePopUp