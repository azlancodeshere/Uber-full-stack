import React, {useContext, useState} from 'react'
import { Link } from 'react-router-dom'
import { CaptainDataContext } from '../context/CaptainContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
function CaptainSignup() {

  const navigate = useNavigate()

 const [email, setEmail] =useState('')
    const [password, setPassword] =useState('')
     const [firstname, setFirstname] =useState('')
      const [lastname, setLastname] =useState('')
      
      

 const [ vehicleColor, setVehicleColor ] = useState('')
  const [ vehiclePlate, setVehiclePlate ] = useState('')
  const [ vehicleCapacity, setVehicleCapacity ] = useState('')
  const [ vehicleType, setVehicleType ] = useState('')

   const {captain, setCaptain} = useContext(CaptainDataContext)



   const submitHandler= async (e)=>{
      e.preventDefault();

      /*setUserData or*/ const captainData= { //kya kya set karna hai email kai andar email or password kai andar password 
    email:email,
    password:password,
    fullname:{
     firstname:firstname,
     lastname:lastname
    },
    vehicle: {
        color: vehicleColor,
        plate: vehiclePlate,
        capacity: vehicleCapacity,
        vehicleType: vehicleType
      }  
    }

    try {
          const response = await axios.post(
            `${import.meta.env.VITE_BASE_URL}/captains/register`,captainData
            
          )
    
          if (response.status === 200 || response.status === 201) {
            const data = response.data
            setCaptain(data.captain)
             localStorage.setItem('token', data.token) // is liye likha kyu kii mai page reload karunga too fir see mujhe signup na karna pade
            navigate('/captain-home')
          } 
    
        } catch (error) {
          console.error("Signup Error:", error.response?.data || error.message)
        }
    

    

       setEmail('')
       setPassword('')
       setFirstname('')  
       setLastname('')
          setVehicleColor('')
           setVehiclePlate('')
          setVehicleCapacity('')
         setVehicleType('')
  }
  return (
     <div className='p-7 h-screen  flex flex-col justify-between'>
     <div>
       <img className='w-16 mb-10' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSVCO4w_adxK32rCXFeKq3_NbLcR9b_js14w&s" alt="" />


      <form onSubmit={(e) =>{submitHandler(e)}}>

         <h3 className='text-lg  font-medium mb-2'>What's our captain's name</h3>
         <div className='flex gap-4 mb-6'>
           <input
         required 
         className='bg-[#eeee]  w-1/2 rounded px-2 py-4 border  text-base placeholder:text-sm'
         type="text"  
         placeholder='First name'
         value={firstname}
         onChange={(e)=>{
         setFirstname(e.target.value)
         }}
         />
          <input
         required 
         className='bg-[#eeee] w-1/2 rounded px-2 py-4 border  text-lg placeholder:text-sm'
         type="text"  
         placeholder='Last name'
          value={lastname}
         onChange={(e)=>{
         setLastname(e.target.value)
         }}
         />
         </div>

        <h3 className='text-lg font-medium mb-2'>What's our captain's email</h3>

        <input
         required  
         className='bg-[#eeee] mb-5 rounded px-2 py-4 border w-full text-lg placeholder:text-base'
         type="email"  
         placeholder='email@example.com'
          value={email}
         onChange={(e)=>{
         setEmail(e.target.value)
         }}
         />

        <h3 className='text-lg font-medium mb-2'>Enter password</h3>
        <input 
        required  
        className='bg-[#eeee] mb-7 rounded px-2 py-4 border w-full text-base placeholder:text-base'
        tpye="password" 
        placeholder='password'
         value={password}
         onChange={(e)=>{
         setPassword(e.target.value)
         }}
        /> 

        <h3 className='text-lg font-medium mb-2'>Vehicle Information</h3>
          <div className='flex gap-4 mb-7'>
            <input
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
              type="text"
              placeholder='Vehicle Color'
              value={vehicleColor}
              onChange={(e) => {
                setVehicleColor(e.target.value)
              }}
            />
            <input
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
              type="text"
              placeholder='Vehicle Plate'
              value={vehiclePlate}
              onChange={(e) => {
                setVehiclePlate(e.target.value)
              }}
            />
          </div>
          <div className='flex gap-4 mb-7'>
            <input
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
              type="number"
              placeholder='Vehicle Capacity'
              value={vehicleCapacity}
              onChange={(e) => {
                setVehicleCapacity(e.target.value)
              }}
            />
            <select
              required
              className='bg-[#eeeeee] w-1/2 rounded-lg px-4 py-2 border text-lg placeholder:text-base'
              value={vehicleType}
              onChange={(e) => {
                setVehicleType(e.target.value)
              }}
            >
 <option value="" disabled>Select Vehicle Type</option>
<option value="car">Car</option>
<option value="auto">Auto</option>
<option value="motorcycle">Moto</option>
            </select>
          </div>

       
      <button
      className='bg-[#111] text-white font-semibold mb-7 rounded px-2 py-4  w-full text-base placeholder:text-base'
      >Create captain account</button>
     
      <p className='text-center'>Already have a account? <Link to='/captain-login' className="text-blue-600">Login here</Link></p>
      </form>
     </div>
     <div> 
     <p className='text-[10px] mt-6 leading-tight'>This site is protected by reCAPTCHA and the <span className='underline'>Google Privacy Policy</span> and <span className='underline'>Terms of Service apply</span>.</p>
     </div>
    </div>
  )
}

export default CaptainSignup