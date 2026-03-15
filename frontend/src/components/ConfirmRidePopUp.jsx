import React, { useState } from 'react' 
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const ConfirmRidePopUp = (props) => {
    
  const [otp, setOtp] = useState('')
  const navigate= useNavigate()


  const submitHandler= async(e)=>{
       e.preventDefault() 

       const response= await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/start-ride`, {
        parms:{
           rideId: props.ride._id,
          otp:otp
        },
         headers:{
          Authorization: `Bearer ${localStorage.getItem(token)}`
        }
       },)

       if (response.status === 200){
        props.setConfirmRidePopUpPanel(false)
        props.setRidePopUpPanel(false)
        navigate('/captain-riding', {state:{ride:props.ride}})
       }
  }


  return (
    <div>
          <h5 onClick={()=>{
         props.setConfirmRidePopUpPanel(false)
       }} className='p-1 text-center w-full absolute top-0'><i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>
       <h3 className='text-2xl font-semibold mb-5 '>Confirm this ride to Start!</h3>
        <div className='flex items-center justify-between p-3 bg-yellow-400 rounded-lg mt-3'>
            <div className='flex items-center gap-3'>
                <img className='h-10 w-10 object-cover rounded-full' src="https://img.freepik.com/free-photo/lifestyle-beauty-fashion-people-emotions-concept-cheerful-cute-shy-asian-girl-cross-arms-chest-modest-pose-looking-away-as-laughing-smiling-silly-stand-white-background_1258-59330.jpg?semt=ais_rp_50_assets&w=740&q=80"   alt=""/>
                <h2 className='text-xl font-medium capitalize'>{props.ride?.user.fullname.firstname}</h2>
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
        
       <div className='mt-6 w-full'>
         <form onSubmit={submitHandler}>

          <input value={otp} onChange={(e)=>setOtp(e.target.value)} type="text"  className='bg-[#eee] font-mono px-6 py-4 text-lg rounded-lg w-full mt-3' placeholder='Enter OTP'/>
            
             <button  className='w-full mt-5 flex justify-center text-lg bg-green-600 text-white font-semibold p-3 rounded-lg'>Confirm</button>
     
     
       < button onClick={() => {
                   props.setConfirmRidePopUpPanel(false)
                   props.setRidePopUpPanel(false) // iska matlb hai kii cancel pai click karne par dono band hoo jayega 
                    
                    }} 
                    className='w-full mt-2 bg-red-600 text-lg text-gray-700 font-semibold p-3 rounded-lg'>Cancel</button>
         </form>
       </div>


              </div>


    </div>
  )
}

export default ConfirmRidePopUp