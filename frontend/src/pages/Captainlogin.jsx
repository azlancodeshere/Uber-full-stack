import React, { useContext, useState }from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { CaptainDataContext } from '../context/CaptainContext'



function Captainlogin(){

 

   const [email, setEmail] =useState('') // aa banaya email kai liye or aa karne see react koo pata chalega kii kya type hoo raha hai soo
  const [password, setpassword] =useState('') // aa banye password kai liye or aa karne see react koo pata chalega kii kya type hoo raha hai soo
   
   const {captain, setCaptain} =useContext(CaptainDataContext)
   const navigate =useNavigate()


   const submitHandler= async(e)=>{
  e.preventDefault(); // iske karne see turant nahi haattata hai
    
   const captain={ //kya kya set karna hai email kai andar email or password kai andar password 
    email:email,
    password:password
   }

   try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/captains/login`,
       captain
      )

      if (response.status === 200 || response.status === 201) {
        const data = response.data
        setCaptain(data.captain)  
        localStorage.setItem('token', data.token) // is liye likha kyu kii mai page reload karunga too fir see mujhe login na karna pade
        navigate('/captain-home')
      }
      } catch (error) {
      console.error("Signup Error:", error.response?.data || error.message)
    }






// aa dono karne see sab fill kar liya or login pai click kiya too fir sab kuch khali hoo jayega 
  setEmail('')
  setpassword('') 

}

  return (
    <div className='p-7 h-screen  flex flex-col justify-between'>
     <div>
       <img className='w-16 mb-3' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSVCO4w_adxK32rCXFeKq3_NbLcR9b_js14w&s" alt="" />


      <form onSubmit={(e) =>{submitHandler(e)}}  >
        <h3 className='text-lg font-medium mb-2'>What's your email</h3>

        <input
         required 
         value={email} // iske likhne see email wale input mai kuch nahi type hoga isly onchange karna hoga 
         onChange={(e)=>{
          setEmail(e.target.value)
         }}

         className='bg-[#eeee] mb-7 rounded px-2 py-4 border w-full text-lg placeholder:text-base'
         type="email"  
         placeholder='email@example.com'
         />

        <h3 className='text-lg font-medium mb-2'>Enter password</h3>
        <input 
        required 
         value={password} // iske likhne see password wale input mai kuch nahi type hoga isly onchange karna hoga 
         onChange={(e)=>{
          setpassword(e.target.value)
         }}
        className='bg-[#eeee] mb-7 rounded px-2 py-4 border w-full text-lg placeholder:text-base'
        tpye="password" 
        placeholder='password'
        />
       
      <button
      className='bg-[#111] text-white font-semibold mb-7 rounded px-2 py-4  w-full text-lg placeholder:text-base'
      >Login</button>
     
      <p className='text-center'>join a fleet? <Link to='/captain-signup'className="text-blue-600">Register as a captain</Link></p>
      </form>
     </div>
     <div> 
      <Link to="/login"
      className='bg-[#d5622d] flex items-center justify-center text-white font-semibold mb-7 rounded px-2 py-4  w-full text-lg placeholder:text-base' 
      >Sign in as User</Link>
     </div>
    </div>
  )
}


export default Captainlogin