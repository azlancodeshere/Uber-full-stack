const dotenv = require('dotenv');
dotenv.config();

const express = require('express');

const cors =require('cors') // yah pai cors koo vv setup karna hai


const app= express();
const cookieParser =require('cookie-parser')
const connectToDb =require('./db/db')
const userRoutes =require('./routes/user.routes')
const captainRoutes =require('./routes/captain.routes')
const mapsRoutes = require('./routes/maps.routes')
const rideRoutes =require('./routes/ride.route')
connectToDb()



app.use(cors()); // iske karne see kya hota hai kii sare website see request accept kar rahe hai par jabb production mai jaynge too cors mai domain millega too sirf useepe jaynge 
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.get('/' ,(req,res)=>{
    res.send('hello world')
});

app.use('/users', userRoutes)
app.use('/captains', captainRoutes)
app.use('/maps', mapsRoutes)
app.use('/rides', rideRoutes)

module.exports = app;