// aa user ka home page hai

import React, { useRef, useState, useEffect} from 'react'
import {useGSAP} from '@gsap/react' //used from moving annimation
 import gsap from 'gsap'
import "remixicon/fonts/remixicon.css"; //icon sab kai liye
import LocationSearchPanel from '../components/LocationSearchPanel';
import VehiclePanel from '../components/VehiclePanel';
import ConfirmRide from '../components/ConfirmRide';
import LookingForDriver from '../components/LookingForDriver';
import WaitingForDrvier from '../components/WaitingForDrvier';
import {useNavigate} from 'react-router-dom'
import axios from "axios";
import {GoogleMap, useJsApiLoader,Marker} from '@react-google-maps/api'
import { SocketContext } from '../context/SocketContext';

import { useContext } from 'react';
import { UserDataContext } from '../context/UserContext';
import LiveTracking from '../components/LiveTracking';

function Home() {

  const [pickup, setPickup] =useState('')
  const [destination, setDestination]= useState('')
  const [panelOpen, setPanelOpen]= useState(false) // input click karne pai pannrl upper aa jaye
  const panelRef=useRef(null)
  const confirmRidePanelRef= useRef(null)
  const vehiclePanelRef=useRef(null)
  const vehicleFoundRef=useRef(null)
  const waitingForDrvierRef=useRef(null)


  const panelCloseRef=useRef(null)
  const [vehiclePanelOpen, setVehiclePanelOpen]= useState(false)//aab jsie kisi location pai click kare too kuch cgange hoo
  const [ConfirmRidePanel, setConfirmRidePanel]=useState(false)
  const [vehicleFound, setVehicleFound] = useState(false)
  const [waitnigForDriver, setWaitnigForDriver] = useState(false)
  const [ pickupSuggestions, setPickupSuggestions ] = useState([])
  const [ destinationSuggestions, setDestinationSuggestions ] = useState([])
  const [ activeField, setActiveField ] = useState(null)
  const [fare, setFare] = useState({})
  const[vehicleType, setVehicleType] = useState(null)
  const [ride, setRide]  = useState()

  const navigate =useNavigate(null)

  // yah pai joo doo function banye hai socketio mai
  const {socket} = useContext(SocketContext)
  const {user} = useContext(UserDataContext)

  
  useEffect(() => {
       console.log(user)
        socket.emit("join", { userType: "user", userId: user._id })
    }, [user])

    socket.on('ride-confirmed', ride=>{
      setWaitnigForDriver(true)
      setVehicleFound(true)
      setRide(ride)
    } )


    socket.on('ride-started', ride=>{
      setWaitnigForDriver(false)
      navigate('/riding', {state:{ride}})
    })

    
      const handlePickupChange = async (e) => {
        setPickup(e.target.value)
        try {
            const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`, {
                params: { input: e.target.value },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }

            })
           
            setPickupSuggestions(response.data)
        } catch {
            // handle error
        }
    }

    const handleDestinationChange = async (e) => {
        setDestination(e.target.value)
        try {
            const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/maps/get-suggestions`, {
                params: { input: e.target.value },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })
            setDestinationSuggestions(response.data)
        } catch {
            // handle error
        }
    }





  const submitHandler=(e)=>{
    e.preventDefault()// iska mtlb hai kii agr agr see user click kar diya too submit na hoo

  }

useGSAP(function(){
  if(panelOpen){
    gsap.to(panelRef.current,{
    height:"70%",
    padding:24
    //opacity:1
  })
  gsap.to(panelCloseRef.current,{ // jab oo joo down-arrow click hoga tab 
    opacity:1
  })
  }else{
     gsap.to(panelRef.current,{
    height:"0%",
    //opacity:0// jab niche jaa rah hai too 0 hoo jye 
  })
  gsap.to(panelCloseRef.current, {// jab oo joo down-arrow click nahi hota hai too
    opacity:0
  })
}
}, [panelOpen])// [] dena jaruri hai kyu kii jab click karenge too upper hoga 


useGSAP(function(){
 if(vehiclePanelOpen){
   gsap.to(vehiclePanelRef.current,{
    transform:'translateY(0)'
  })
 }else{
     gsap.to(vehiclePanelRef.current,{
    transform:'translateY(100%)'
  })
 }
},[vehiclePanelOpen])


useGSAP(function(){
 if(ConfirmRidePanel){
   gsap.to(confirmRidePanelRef.current,{
    transform:'translateY(0)'
  })
 }else{
     gsap.to(confirmRidePanelRef.current,{
    transform:'translateY(100%)'
  })
 }
},[ConfirmRidePanel])



useGSAP(function(){
 if(vehicleFound){
   gsap.to(vehicleFoundRef.current,{
    transform:'translateY(0)'
  })
 }else{
     gsap.to(vehicleFoundRef.current,{
    transform:'translateY(100%)'
  })
 }
},[vehicleFound])


useGSAP(function(){
 if(waitnigForDriver){
   gsap.to(waitingForDrvierRef.current,{
    transform:'translateY(0)'
  })
 }else{
     gsap.to(waitingForDrvierRef.current,{
    transform:'translateY(100%)'
  })
 }
},[waitnigForDriver])


   async function findTrip(){
    setVehiclePanelOpen(true)
    setPanelOpen(false)

   const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/rides/get-fare`,{
      params:{pickup, destination},
      headers:{
        Authorization:`Bearer ${localStorage.getItem('token')}`
      }
    });
    setFare(response.data)
    console.log("fare of all:",response.data)
   }
    
     async function createRide(){
       const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/rides/create`,{
        pickup,
        destination,
        vehicleType,
     }, { 
      headers:{
        Authorization:`Bearer ${localStorage.getItem('token')}`
      }
    });
   // setVehicleType(response.data)
    console.log(response.data)
  }




  return (
    <div className='h-screen relative overflow-hidden'>
      <img  className="w-16 absolute left-5 top-5 "  src='https://freelogopng.com/images/all_img/1659761100uber-logo-png.png'  alt=""/>
      <div className='h-screen w-screen'>
      <LiveTracking/>
      </div>
      <div className='flex flex-col justify-end h-screen absolute top-0 w-full'>
       <div className='h-[30%] p-8 bg-white relative'>

        <h5 ref={panelCloseRef} onClick={()=>{
          setPanelOpen(false)
        }}className='absolute  opacity-0 right-6 top-6 text-2xl'>
        
          <i className='ri-arrow-down-s-line'></i>
        </h5>
         
          <h4 className='text-2xl font-semibold'>Find a trip</h4>
        <form onSubmit={(e)=>{
            submitHandler(e)
        }}> 
          <div className="line absolute h-16 w-1 top-[45%] left-20 bg-gray-900 rounded-full"></div>
          <input 
          onClick={()=>{
            setPanelOpen(true) 
            setActiveField('pickup')
          }}
          value={pickup}
          onChange={handlePickupChange}
          className='bg-[#eee] px-12 py-2 text-lg rounded-lg w-full mt-5'
           type="text" 
           placeholder='Add a pick-up location'
           />
          <input
          onClick={()=>{
            setPanelOpen(true) 
            setActiveField('destination')
          }}
          value={destination}
          onChange={handleDestinationChange}
          className='bg-[#eee] px-12 py-2 text-lg rounded-lg w-full mt-3' 
          type="text"
           placeholder='Enter your destination'
           />
        </form>
        <button
               onClick={findTrip}
                 className='bg-black text-white px-4 py-2 rounded-lg mt-3 w-full'>
                   Find Trip
                   </button>
        </div>
        <div  ref={panelRef} className=' bg-white  h-0'>
        <LocationSearchPanel  
        suggestions={activeField === 'pickup' ? pickupSuggestions : destinationSuggestions}
         setPanelOpen={setPanelOpen} setVehiclePanel={setVehiclePanelOpen}
           setPickup={setPickup} setDestination={setDestination}  activeField={activeField}/>
        </div>
      </div>
    
      <div ref={vehiclePanelRef} className='fixed  w-full z-10 translate-y-full bg-white bottom-0 px-3 py-6 pt-12'>
        <VehiclePanel
       selectVehicle={setVehicleType}
        fare={fare}  setVehicleType={setVehicleType} setConfirmRidePanel={setConfirmRidePanel} setVehiclePanelOpen={setVehiclePanelOpen}/>
       </div>


       <div ref={confirmRidePanelRef} className='fixed  w-full z-10 translate-y-full bg-white bottom-0 px-3 py-6 pt-12'>
        <ConfirmRide 
        //confirm ride pai 3 chij bhejenge 
        pickup={pickup}
        destination={destination}
        fare={fare}
        vehicleType={vehicleType}
        createRide={createRide}
        setConfirmRidePanel={setConfirmRidePanel} setVehicleFound={setVehicleFound}/>
       </div>


       <div ref={vehicleFoundRef}  className='fixed  w-full z-10 translate-y-full bg-white bottom-0 px-3 py-6 pt-12'>
        <LookingForDriver 
         pickup={pickup}
        destination={destination}
        fare={fare}
        vehicleType={vehicleType}
         createRide={createRide}
        setVehicleFound={setVehicleFound} />
       </div>


       
       <div ref={waitingForDrvierRef} className='fixed  w-full z-10 translate-y-full bg-white bottom-0 px-3 py-6 pt-12'>
        <WaitingForDrvier 
        ride={ride}
        setVehicleFound={setVehicleFound}
       setWaitnigForDriver={setWaitnigForDriver}
        waitingForDriver={waitingForDrvierRef} 
        />
       </div>
    </div>  
  )
}
 
export default Home 