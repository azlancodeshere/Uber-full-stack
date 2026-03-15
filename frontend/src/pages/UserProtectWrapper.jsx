// agar mai login nahi huwa too mens kii mera email ya password galat huwa too   isi page mai rahne doo
  
  import React, { useContext,useEffect, useState } from 'react'
import { UserDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const UserProtectWrapper = ({
    children
}) => {

     const token = localStorage.getItem('token')
    const navigate = useNavigate()
    const { user, setUser } = useContext(UserDataContext)
    const [ isLoading, setIsLoading ] = useState(true)

    /*  // agar user login karne kai badd page reload kar deta hai too fir see usko login karna padega isly token use kar lenge
      const token= localStorage.getItem('token')
   // const { user } = useContext(UserDataContext) usedr par abb depend na honge depends on token
    const navigate = useNavigate()
   const {user, setUser} =useContext(UserDataContext)*/

   useEffect(()=>{
     if (!token) {
        navigate('/login')
    }
     axios.get(`${import.meta.env.VITE_BASE_URL}/users/profile`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }).then(response => {
            if (response.status === 200) {
                setUser(response.data)
                setIsLoading(false)
            }
        })
            .catch(err => {
                console.log(err)
                localStorage.removeItem('token')
                navigate('/login')
            })

   }, [token])
    
    if (isLoading) {
        return (
            <div>Loading...</div>
        )
    }

    return (
        <>
            {children}
        </>
    )
}

export default UserProtectWrapper