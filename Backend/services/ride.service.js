const { send } = require('process');
const rideModel = require('../models/ride.model');
const mapService =require('./maps.service')
const crypto = require("crypto");
const bcrypt = require('crypto');
const { sendMessageToSocketId } = require('../socket');




 async function getFare(pickup, destination){ // aa is liye function banye kyu kii ham isse distance or time pata chal jyga fir use according uska fare nikal lenge or aa map.service mai bana rakha hai
    if(!pickup || !destination){
        throw new Error('pickup and destination are required');
    }

    const distanceTime = await mapService.getDistanceTime(pickup, destination) // joo vv distancetime lagne wla hai oo pickup nad destination kai time return kar dega 

      const baseFare = {
        auto: 30,
        car: 50,
        moto: 20
    };

    const perKmRate = {
        auto: 10,
        car: 15,
        moto: 8
    };

    const perMinuteRate = {
        auto: 2,
        car: 3,
        moto: 1.5
    };



    const fare = {// math.round isss liye lagya kyu kii iseee point mai answer nahi aayega
        auto: Math.round(baseFare.auto + ((distanceTime.distance.value / 1000) * perKmRate.auto) + ((distanceTime.duration.value / 60) * perMinuteRate.auto)),
        car: Math.round(baseFare.car + ((distanceTime.distance.value / 1000) * perKmRate.car) + ((distanceTime.duration.value / 60) * perMinuteRate.car)),
        moto: Math.round(baseFare.moto + ((distanceTime.distance.value / 1000) * perKmRate.moto) + ((distanceTime.duration.value / 60) * perMinuteRate.moto))
    };

    return fare;


}

module.exports.getFare = getFare;

// abb kya hai jab ride create ho jayega tootoo otp generate hoga 
function getOtp(num) {// num kii kitne no. ka otp chhiye 
    function generateOtp(num) {
        const otp = crypto.randomInt(Math.pow(10, num - 1), Math.pow(10, num)).toString();
        return otp;
    }
    return generateOtp(num);
}



module.exports.createRide = async({
    user, pickup, destination, vehicleType
})=>{
     
     if (!user || !pickup || !destination || !vehicleType) {
        throw new Error('All fields are required');
    }

    const fare = await getFare(pickup, destination); // yah pai fare calclute hoo raha hai getfare function koo call kar kai



    const ride = rideModel.create({
        user,
        pickup,
        destination,
        otp: getOtp(6),
        fare: fare[ vehicleType ] //  fare calclute karne kai liye joo vv user nai vechile select kiya hoga uske accordieng fare calculate karenge 
    })

    return ride;
}


module.exports.confirmRide = async({
    rideId, captain
})=>{
    if (!rideId){
        throw new Error('Ride id is required')
    }

    await rideModel.findOneAndUpdate({
        _id:rideId
    },{
        status:'accepted',
        captain: captain._id
    })

    const ride = await rideModel.findOne({
        _id: rideId 
    }).populate('user').populate('captain').select('+otp')

    if(!ride){
        throw new Error('Ride id is found')
    }

    
    return ride;

}


module.exports.startRide= async({rideId, otp, captain}) =>{
    
     if (!rideId || !otp){
        throw new Error('Ride id and OTP is required')
    }
   
     const ride = await rideModel.findOne({
        _id: rideId 
    }).populate('user').populate('captain').select('+otp')

    if(!ride){
        throw new Error('Ride id is found')
    }

    if(ride.status !== 'accepted'){
        throw  new Error('Ride not accepted')
    }

     if(ride.status !== otp){
        throw  new Error('Invalid OTP')
    }
   
     await rideModel.findOneAndUpdate({
        _id:rideId
    },{
        status:'ongoing',
       
    })
   // ride start hone kai badd ham socket io kai through ham user koo message bhejenge kii ride shuru hoo chuki hai 
    sendMessageToSocketId(ride.user.socketId, {
        event: 'ride-started',
        data:ride
    })

    return ride;

}


module.exports.endRide= async({rideId, captain})=>{
    
     if (!rideId){
        throw new Error('Ride id is required')
    }
   
     const ride = await rideModel.findOne({
        _id: rideId,
        captain: captain._id
    }).populate('user').populate('captain').select('+otp')


     if(!ride){
        throw new Error('Ride id is found')
    }

     if(ride.status !== 'ongoing'){
        throw  new Error('Ride not ongoing')
    }


      await rideModel.findOneAndUpdate({
        _id:rideId
    },{
        status:'completed',
       
    })

     
}


