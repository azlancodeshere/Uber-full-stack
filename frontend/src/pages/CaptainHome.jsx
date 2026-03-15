import React, {useState,useRef, useEffect} from 'react'
import {Link} from 'react-router-dom'
 import gsap from 'gsap'
 import "remixicon/fonts/remixicon.css";
 import {useGSAP} from '@gsap/react'
import CaptainDetails from '../components/CaptainDetails'
import RidePopUp from '../components/RidePopUp'
import ConfirmRidePopUp from '../components/ConfirmRidePopUp';
import { CaptainDataContext } from '../context/CaptainContext';
import { SocketContext } from '../context/SocketContext';
import { useContext } from 'react';
import ConfirmRide from '../components/ConfirmRide';
import axios from 'axios'

function CaptainHome() {
     
    const [ridePopUpPanel, setRidePopUpPanel] = useState(false) 
     const [confirmRidePopUpPanel, setConfirmRidePopUpPanel] = useState(false) 
     const [ride, setRide]= useState(null)
    const ridePopUpPanelRef = useRef(null)
     const confirmRidePopUpPanelRef=useRef(null)

      const {socket} = useContext(SocketContext)
       const {captain} = useContext(CaptainDataContext)
  
       useEffect(() => {
              console.log(captain)
               socket.emit("join", { userType: "captain", userId: captain._id 
               })

               //yaha pai live location kai liye joo time lagega update hoga socket.io mai
               const updateLocation =()=>{
                if (navigator.geolocation){
                  navigator.geolocation.getCurrentPosition(position=>{

                    console.log({
               userId: captain._id,
                          location:{
                             lat: position.coords.latitude,
                             lng: position.coords.longitude
                          }
                       });



                    socket.emit('update-location-captain',{
                      userId: captain._id,
                      location:{
                             lat:position.coords.latitude,
                             lng:position.coords.longitude
                      }
                    })
                })
                }
               }

                 const locationInterval = setInterval(updateLocation, 10000)
                 //iske karne see live location ka acces rahega 
             updateLocation()

        // return () => clearInterval(locationInterval)
        })

       // yaha pai joo hamne joo event  server see send kiya hai usko listen karna hai      
        socket.on('new-ride', (data)=>{
          console.log(data)
          setRide(data)
          setRidePopUpPanel(true)
        })


     async function confirmRide(){

      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/confirm`,{
               
        rideId: ride._id,
        captainId:captain._id,

      },{
         headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      })
      setRidePopUpPanel(false)
      setConfirmRidePopUpPanel(true)
     }  


 useGSAP(function(){
 if(ridePopUpPanel){
   gsap.to(ridePopUpPanelRef.current,{   //agar value true hai too if wla dhekiga warna else wala dhikega 
    transform:'translateY(0)'
  })
 }else{
     gsap.to(ridePopUpPanelRef.current,{
    transform:'translateY(100%)'
  })
 }
},[ridePopUpPanel])


 useGSAP(function(){
 if(confirmRidePopUpPanel){
   gsap.to(confirmRidePopUpPanelRef.current,{   //agar value true hai too if wla dhekiga warna else wala dhikega 
    transform:'translateY(0)'
  })
 }else{
     gsap.to(confirmRidePopUpPanelRef.current,{
    transform:'translateY(100%)'
  })
 }
},[confirmRidePopUpPanel])




  return (  
     <div className='h-screen'>
      <div className='fixed p-6 top-0 flex items-center justify-between w-screen'> 
         <img  className="w-16 "  src='https://freelogopng.com/images/all_img/1659761100uber-logo-png.png'  alt=""/>
          <Link to='/captain-home' className='h-10 w-10 bg-green-800 flex items-center justify-center rounded-full'>
                <i className="text-lg font-medium ri-logout-box-r-line"></i>
            </Link>
            </div>
        <div className='h-3/5'>
            <img  className="h-full w-full object-cover"  src="https://www.medianama.com/wp-content/uploads/2018/06/Screenshot_20180619-112715.png.png" alt=""/>
        </div>
        <div className='h-2/5 p-6'>

       <CaptainDetails/>
         </div> 
          <div  ref={ridePopUpPanelRef}  className='fixed  w-full z-10  bg-white bottom-0 translate-y-full px-3 py-10 pt-12'>
           <RidePopUp
           ride={ride}
            setRidePopUpPanel={setRidePopUpPanel}
            setConfirmRidePopUpPanel={setConfirmRidePopUpPanel}
            confirmRide={confirmRide}
            />
       </div>
       <div  ref={confirmRidePopUpPanelRef}  className='fixed  w-full z-10 h-screen  bg-white bottom-0 translate-y-full px-3 py-10 pt-12'>
           <ConfirmRidePopUp 
           ride={ride}
            setConfirmRidePopUpPanel={setConfirmRidePopUpPanel} 
             setRidePopUpPanel={setRidePopUpPanel} />
       </div>
       
          </div> 
  )
}

export default CaptainHome