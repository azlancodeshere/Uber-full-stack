import React, {createContext, useEffect} from 'react'
import {io} from 'socket.io-client';



export const SocketContext= createContext();

const socket = io(`${import .meta.env.VITE_BASE_URL}`);

const SocketProvider =({children})=>{
    useEffect(()=>{

        // Basic connection logic
        socket.on('connect', ()=>{
            console.log('connected to server');
        });

        socket.on('disconnect', ()=>{
            console.log('Disconnected from server')
        });
      // yha see return socket.disconnect iss liye hatye kyu kii connect hite hee dissconect hoo jaa raha tha 
},[]);



return (
    <SocketContext.Provider value={{socket}}>
            {children}
            </SocketContext.Provider>
    );

};
export default SocketProvider;