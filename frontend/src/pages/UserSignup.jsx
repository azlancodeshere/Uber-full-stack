import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'  // frontend see joo data aayag too send karna hai server tak
import { UserDataContext } from '../context/UserContext'
import Home from './Home'

function UserSignup() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstname, setFirstname] = useState('')
  const [lastname, setLastname] = useState('')
   const [userData, setUserData] = useState({})

  const navigate = useNavigate()
  const { user, setUser } = useContext(UserDataContext)

  
  
  const submitHandler = async (e) => {  //async is liye lagaya kyu kii axios kai koo await karye hai
    e.preventDefault()
    
    // user mai sab fill karne kai badd  sign up pia click karen kai badd data save hoo jye 
      /*setUserData*/ const newUser = { //kya kya set karna hai email kai anadr email password kai andar password
      email,
      password,
      fullname: {
        firstname,
        lastname
      }
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/users/register`,
        newUser
      )

      if (response.status === 200 || response.status === 201) {
        const data = response.data
        setUser(data.user)
         localStorage.setItem('token', data.token) // is liye likha kyu kii mai page reload karunga too fir see mujhe signup na karna pade
        navigate('/home')
      }

    } catch (error) {
      console.error("Signup Error:", error.response?.data || error.message)
    }

    // Clear form
    setEmail('')
    setPassword('')
    setFirstname('')
    setLastname('')
  }

  return (
    <div className='p-7 h-screen flex flex-col justify-between'>
      <div>

        <img
          className='w-16 mb-10'
          src="https://freelogopng.com/images/all_img/1659761100uber-logo-png.png"
          alt="logo"
        />

        <form onSubmit={submitHandler}>

          <h3 className='text-lg font-medium mb-2'>What's your name</h3>

          <div className='flex gap-4 mb-6'>
            <input
              required
              className='bg-[#eeee] w-1/2 rounded px-2 py-4 border text-base placeholder:text-sm'
              type="text"
              placeholder='First name'
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
            />

            <input
              required
              className='bg-[#eeee] w-1/2 rounded px-2 py-4 border text-base placeholder:text-sm'
              type="text"
              placeholder='Last name'
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
            />
          </div>

          <h3 className='text-lg font-medium mb-2'>What's your email</h3>

          <input
            required
            className='bg-[#eeee] mb-5 rounded px-2 py-4 border w-full text-base placeholder:text-base'
            type="email"
            placeholder='email@example.com'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <h3 className='text-lg font-medium mb-2'>Enter password</h3>

          <input
            required
            className='bg-[#eeee] mb-7 rounded px-2 py-4 border w-full text-base placeholder:text-base'
            type="password"
            placeholder='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className='bg-[#111] text-white font-semibold mb-7 rounded px-2 py-4 w-full text-base'
          >
            Create account
          </button>

          <p className='text-center'>
            Already have an account?{" "}
            <Link to='/login' className="text-blue-600">
              Login here
            </Link>
          </p>

        </form>
      </div>

      <div>
        <p className='text-[10px] leading-tight'>
          By proceeding, you consent to get calls, WhatsApp or SMS messages,
          including by automated means, from Uber and its affiliates to the number provided.
        </p>
      </div>
    </div>
  )
}

export default UserSignup