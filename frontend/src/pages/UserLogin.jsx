import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserDataContext } from '../context/UserContext'
import axios from 'axios' 


function UserLogin() {
  const [email, setEmail] =useState('') // aa banaya email kai liye or aa karne see react koo pata chalega kii kya type hoo raha hai soo
  const [password, setPassword] =useState('') // aa banye password kai liye or aa karne see react koo pata chalega kii kya type hoo raha hai soo
   const [userData, setUserData] = useState({}) //user ka login data rakhne kai liye banaya hai
   
   const navigate = useNavigate()
  const { user, setUser } = useContext(UserDataContext)

   const submitHandler= async (e)=>{ // async is liye lagaya kyu kii axios kai koo await karye hai

  e.preventDefault(); // iske karne see turant nahi haattata hai
    
  /* setUserData 0r*/ const userData ={ //kya kya set karna hai email kai andar email or password kai andar password 
    email:email,
    password:password
   }
  

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/users/login`,
        userData
      )

      if (response.status === 200 || response.status === 201) {
        const data = response.data
        setUser(data.user)
        localStorage.setItem('token', data.token) // is liye likha kyu kii mai page reload karunga too fir see mujhe login na karna pade
        navigate('/home')
      }
      } catch (error) {
      console.error("Signup Error:", error.response?.data || error.message)
    }

    
 


// aa dono karne see sab fill kar liya or login pai click kiya too fir sab kuch khali hoo jayega 
  setEmail('')
  setPassword('') 

}

  return (
    <div className='p-7 h-screen  flex flex-col justify-between'>
     <div>
       <img className='w-16 mb-10' src="https://freelogopng.com/images/all_img/1659761100uber-logo-png.png" alt="" />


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
          setPassword(e.target.value)
         }}
        className='bg-[#eeee] mb-7 rounded px-2 py-4 border w-full text-lg placeholder:text-base'
        tpye="password" 
        placeholder='password'
        /> 
       
      <button
      className='bg-[#111] text-white font-semibold mb-7 rounded px-2 py-4  w-full text-lg placeholder:text-base'
      >Login</button>
     
      <p className='text-center'>New here? <Link to='/signup'className="text-blue-600">Register as a user</Link></p>
      </form>
     </div>
     <div> 
      <Link to="/captain-login"
      className='bg-[#347091] flex items-center justify-center text-white font-semibold mb-7 rounded px-2 py-4  w-full text-lg placeholder:text-base' 
      >Sign in as captain</Link>
     </div>
    </div>
  )
}

export default UserLogin