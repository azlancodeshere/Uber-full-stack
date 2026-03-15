// context bantate hai data koo centerlized karne kai lye means kii data dat isme presnt hoo orr jisko jisko cchiye oo yaha see aaa kar lay lai


import React, {createContext, useState} from 'react'
export const UserDataContext =createContext() //isse data age pass hoga or isme user ka data rahega 

const UserContext =({children}) =>{

    const [user, setUser] =useState({
        email:'',
        fullname:{
            firstName:'',
            lastNmae:''
        }
    })
  return (
    <div>
       <UserDataContext.Provider value={{user, setUser}}>
         {children}
       </UserDataContext.Provider>
        </div>
  )
}

export default UserContext