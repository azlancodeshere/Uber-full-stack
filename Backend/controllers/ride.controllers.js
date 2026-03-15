const { validationResult } = require('express-validator')

const rideService = require('../services/ride.service');
const mapService = require('../services/maps.service')
const { sendMessageToSocketId } = require('../socket');
const rideModel = require('../models/ride.model');

module.exports.createRide = async (req, res, next) => {

    const errors = validationResult(req)
    if (!errors.isEmpty()) {// agar un 3 mai see joo galat aa raha hai   too oo return mai mil jayga errers.array
        return res.status(400).json({ errors: errors.array() });
    }

    const { userId, pickup, destination, vehicleType } = req.body// joo kii route mai bana hai

    try {
        const ride = await rideService.createRide({ user: req.user._id, pickup, destination, vehicleType });

        if (ride) {
            return res.status(201).json(ride);
        }

        const pickupCoordinates = await mapService.getAddressCoordinate(pickup)
        // console.log(pickupCoordinates);

        const captainInRadius = await mapService.getCaptainsInTheRadius(pickupCoordinates.ltd, pickupCoordinates.lng, 2)// 2 hai soo 2 km hai means kii 2 km kai radius mai jitne vv captains available hinge sare mil jaynge 
        // joo ride kii detail bhejna hoga uske liye jo otp aa raha hai usko hattana hoga 
        ride.otp = ""  


        // aab joo token userid mila hai usko send nahi karna hai token kai andar jo  hai usko karnna hai
        const rideWithUser = await rideModel.findOne({ _id: ride._id }).populate('user')
        console.log(rideWithUser)

        captainInRadius.map(captain => {

            sendMessageToSocketId(captain.socketId, {
                event: 'new-ride',
                data: rideWithUser
            })

        })


    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

module.exports.getFare = async (req, res, next) => {

    const errors = validationResult(req)
    if (!errors.isEmpty()) {// agar un 3 mai see joo galat aa raha hai   too oo return mai mil jayga errers.array
        return res.status(400).json({ errors: errors.array() });
    }

    const { pickup, destination } = req.query// joo kii route mai bana hai

    try {
        const fare = await rideService.getFare(pickup, destination);
        return res.status(201).json(fare);

    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
}

module.exports.confirmRide= async(req,res,next)=>{
   
     const errors = validationResult(req)
    if (!errors.isEmpty()) {// agar un 3 mai see joo galat aa raha hai   too oo return mai mil jayga errers.array
        return res.status(400).json({ errors: errors.array() });
    }

    const {rideId}= req.body;

   try {
       
     const ride= await rideService.confirmRide({rideId, captain: req.captain});
     
     // ride too confirm hoo chuki hai par yahi same chij user koo vv batna hai 
     sendMessageToSocketId(ride.user.socketId, {
        event: 'ride-confirmed',
        data:ride
     })

     return res.ststus(200).json(ride);
   } catch (err) {
       return res.status(500).json({message: err.message})
   }

}


module.exports.startRide= async(req,res,next)=>{

    const errors = validationResult(req)
    if (!errors.isEmpty()) {// agar un 3 mai see joo galat aa raha hai   too oo return mai mil jayga errers.array
        return res.status(400).json({ errors: errors.array() });
    }
    const {rideId , otp }= req.query

    try {
        
         const ride= await rideService.startRide({rideId, otp,  captain: req.captain});

         sendMessageToSocketId(ride.user.socketId, {
        event: 'ride-confirmed',
        data:ride
     })

     return res.ststus(200).json(ride);
     
    } catch (err) {
        
         return res.status(500).json({message: err.message})
    }
}


module.exports.endRide =async(req,res,next)=>{

      const errors = validationResult(req)
    if (!errors.isEmpty()) {// agar un 3 mai see joo galat aa raha hai   too oo return mai mil jayga errers.array
        return res.status(400).json({ errors: errors.array() });
    }

    const {rideId} =req.body;
    
    try {

         const ride= await rideService.endRide({rideId, captain: req.captain});

          sendMessageToSocketId(ride.user.socketId, {
        event: 'ride-ended',
        data:ride
     })

     return res.ststus(200).json(ride);
     
        
    } catch (err) {
        
         return res.status(500).json({message: err.message})
    }
}