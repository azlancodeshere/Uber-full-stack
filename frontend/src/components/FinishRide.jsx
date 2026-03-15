import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import "remixicon/fonts/remixicon.css"; //icon sab kai liye 

import {useGSAP} from '@gsap/react' //used from moving annimation
import gsap from 'gsap'
import axios from 'axios'


const FinishRide = (props) => {
    
       const navigate =useNavigate()
    async function endRide(){
        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/end-ride`,{

           
                rideId:props.ride._id
            
        },{
            headers:{
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        } )

        if (response.status === 200){
            props.setFinishRidePanel(false)
            props.setFinishRidePanel(false)
            navigate('/captain-home')
        }

    }



  return (
         
      <div>
          <h5 onClick={()=>{
         props.setFinishRidePanel(false)
       }} className='p-1 text-center w-full absolute top-0'><i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>
       <h3 className='text-2xl font-semibold mb-5 '>Finish this Ride</h3>
        <div className='flex items-center justify-between p-3 border-2 border-yellow-400 rounded-lg mt-3'>
            <div className='flex items-center gap-3'>
                <img className='h-10 w-10 object-cover rounded-full' src="https://img.freepik.com/free-photo/lifestyle-beauty-fashion-people-emotions-concept-cheerful-cute-shy-asian-girl-cross-arms-chest-modest-pose-looking-away-as-laughing-smiling-silly-stand-white-background_1258-59330.jpg?semt=ais_rp_50_assets&w=740&q=80"   alt=""/>
                <h2 className='text-xl font-medium'>{props.user?.user.fullname.firstname}</h2>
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
        
       <div className='mt-10 w-full'>
        
            
            <button 
            onClick={endRide}
            className='w-full mt-5 flex justify-center bg-green-600 text-white text-lg font-semibold p-3 rounded-lg'>Finish Ride</button> 

                   
         
       </div>
       </div>
        </div>
    
  )
}

export default FinishRide