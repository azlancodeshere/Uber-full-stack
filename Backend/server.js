/*const http = require('http')
const app = require('./app')
const port =process.env.Port || 3000

const server = http.createServer(app)

server.listen(port,()=>{ // port koo hame call kiya  orr jaise server calu hoga fir aak callback diya 
    console.log(`server is running on port ${port}`)
})*/



require('dotenv').config()   // 👈 VERY IMPORTANT

console.log("API KEY LOADED:", process.env.GOOGLE_MAPS_API ? "YES" : "NO");
const http = require('http')
const app = require('./app')
const {initializeSocket} = require('./socket')
const port = process.env.PORT || 5000 // also fix this

const server = http.createServer(app)

initializeSocket(server);
server.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})