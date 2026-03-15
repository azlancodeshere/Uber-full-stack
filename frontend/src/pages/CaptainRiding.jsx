import React, {useState, useContext, useRef} from 'react'
import { Link, useLocation } from 'react-router-dom'
import "remixicon/fonts/remixicon.css"; //icon sab kai liye 
import FinishRide from '../components/FinishRide';
import {useGSAP} from '@gsap/react' //used from moving annimation
import gsap from 'gsap'
import LiveTracking from '../components/LiveTracking';

const CaptainRiding = () => {

    const[finishRidePanel, setFinishRidePanel] = useState(false)
    const finishRidePanelRef= useRef(null)
    const location =useLocation()
    const rideData = location.state?.ride
  
    useGSAP(function(){
 if(finishRidePanel){
   gsap.to(finishRidePanelRef.current,{   //agar value true hai too if wla dhekiga warna else wala dhikega 
    transform:'translateY(0)'
  })
 }else{
     gsap.to(finishRidePanelRef.current,{
    transform:'translateY(100%)'
  })
 }
},[finishRidePanel])






  return (
   
         <div className='h-screen relative '>

        

      <div className='fixed p-6 top-0 flex items-center justify-between w-screen'> 
         <img  className="w-16 "  src='https://freelogopng.com/images/all_img/1659761100uber-logo-png.png'  alt=""/>
          <Link to='/captain-home' className='h-10 w-10 bg-green-800 flex items-center justify-center rounded-full'>
                <i className="text-lg font-medium ri-logout-box-r-line"></i>
            </Link>
            </div>
      
        <div className='h-1/5 p-6 flex relative bg-yellow-400 items-center justify-between'
            onClick={()=>{
              setFinishRidePanel(true)
            }}
            >
            <h5 onClick={()=>{
        
       }} className='p-1 text-center w-screen absolute top-0'><i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>

           <h4 className='text-xl font-semibold flex items-center '>4 km away</h4>
           <button  className=' bg-green-600 text-white font-semibold p-3 px-10 rounded-lg'>Complete Riding</button>
         </div>  
            <div ref={finishRidePanelRef } className='fixed  w-full z-[500] translate-y-full bg-white bottom-0 px-3 py-6 pt-12'>
         <FinishRide 
         ride={rideData} 
         setFinishRidePanel={setFinishRidePanel}/>
       </div>

         <div className='h-full fixed w-screen top-0 z-[-1]'>
           <LiveTracking/>
        </div>
        
          </div>
          
  )
}

export default CaptainRiding