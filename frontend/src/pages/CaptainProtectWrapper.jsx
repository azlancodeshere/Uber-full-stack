import React, { useContext,useEffect, useState } from 'react'
import { CaptainDataContext} from '../context/CaptainContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const CaptainProtectWrapper = ({
    children
}) => {
      // agar user login karne kai badd page reload kar deta hai too fir see usko login karna padega isly token use kar lenge
      const token= localStorage.getItem('token')
   // const { user } = useContext(UserDataContext) usedr par abb depend na honge depends on token
    const navigate = useNavigate()
    const {captain, setCaptain} =useContext(CaptainDataContext)
    const [isLoading, setIsLoading] =useState(true) // array mai isly band kiya kyu kii setIsLoading koi function nahi hai


   useEffect(()=>{
     if (!token) {
        navigate('/captain-login')
        return;
    }
   
    
   axios.get(`${import.meta.env.VITE_BASE_URL}/captains/profile`,{
    headers:{
        Authorization:`Bearer ${token}`
    }
   }).then(response=>{
    if(response.status === 200){
        setCaptain(response.data.captain)
        setIsLoading(false)
    }
   }) // orr aa error means catch kab hoga jab aapka token validate nahi hoga 
   .catch(err=>{
    console.log(err)
    localStorage.removeItem('token')// agar token expire hoo gya too remove kar denge
    navigate('/captain-login')
   })
}, [token])
  

if (isLoading) {
  return <div>Loading...</div>;
}

    return (
        <>
            {children}
        </>
    )
}

export default CaptainProtectWrapper