import React from 'react'

const VehiclePanel=(props) =>{
  return (
    <div> <h5 onClick={()=>{
         props.setVehiclePanelOpen(false)
       }} className='p-1 text-center w-full absolute top-0'><i className="text-3xl text-gray-200 ri-arrow-down-wide-line"></i></h5>
       <h3 className='text-2xl font-semibold mb-5'> Choose a Vechile</h3>
        <div onClick={()=>{
          props.setConfirmRidePanel(true)
          props.setVehicleType('car')

        }}  className='flex border-2 active:border-black  mb-2 rounded-xl w-full p-3 items-center justify-between'>
          <img className="h-12"   src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=956/height=538/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy85MDM0YzIwMC1jZTI5LTQ5ZjEtYmYzNS1lOWQyNTBlODIxN2EucG5n" alt=''/>
          <div className= 'ml-2 w-1/2'>
            <h4 className='font-medium text-sm'>UberGo <span><i className="ri-user-3-fill"></i>4</span></h4>
            <h5 className='font-normal text-xs text-gray-600'>2 mins away</h5>
            <p>Affordable, compact rides</p>
          </div>
          <h2 className='text-lg font-semibold'>₹{props.fare.car}</h2>
        </div>
         <div onClick={()=>{
          props.setConfirmRidePanel(true)
          props.setVehicleType('moto')  
          }} className='flex border-2 active:border-black mb-2 rounded-xl w-full p-3 items-center justify-between'>
          <img className="h-12"   src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=956/height=538/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy85MjAwMTg5YS03MWMwLTRmNmQtYTlkZS0xYjZhODUyMzkwNzkucG5n" alt=''/>
          <div className= ' ml-2 w-1/2'>
            <h4 className='font-medium text-sm'>Moto <span><i className="ri-user-3-fill"></i>1</span></h4>
            <h5 className='font-normal text-xs text-gray-600'>5 mins away</h5>
            <p>Affordable motorcycle rides</p>
          </div>
          <h2 className='text-lg font-semibold'>₹{props.fare.moto}</h2>
        </div>
         <div onClick={()=>{
          props.setConfirmRidePanel(true)
          props.setVehicleType('auto')
          }} className='flex border-2 active:border-black mb-2 rounded-xl w-full p-3 items-center justify-between'>
          <img className="h-12"   src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiYZNGPspo5yDiYR9DP05wsjLh1skE79Jfng&s" alt=''/>
          <div className= ' ml-2 w-1/2'>
            <h4 className='font-medium text-sm'>Auto <span><i className="ri-user-3-fill"></i>3</span></h4>
            <h5 className='font-normal text-xs text-gray-600'>11 mins away</h5>
            <p>Affordable Auto rides</p>
          </div>
          <h2 className='text-lg font-semibold'>₹{props.fare.auto}</h2>
        </div>
    </div>
  )
}

export default  VehiclePanel


// aa joo confirmRidePanel hai sso upper wale 3 pai active hoga 