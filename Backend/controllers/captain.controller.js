const captainModel = require('../models/captain.model');
const captainService = require('../services/captain.service');
const blackListTokenModel = require('../models/blacklistToken.model');
const { validationResult } = require('express-validator'); // valid dat aa rha hai kii nahi

console.log("JWT_SECRET VALUE:", process.env.JWT_SECRET);
console.log("Google_MAP_API:",process.env.GOOGLE_MAP_API);
console.log("API KEY LOADED:", process.env.GOOGLE_MAP_API ? "YES" : "NO");

module.exports.registerCaptain = async (req,res,next)=>{
     
    const errors = validationResult(req)
    if(!errors.isEmpty()){// agar un 7 mai see kuch data  aa raha hai joo galat  return mai mil jayga errers.array
        return res.status(400).json({errors:errors.array()});
        
    } 

    // abb joo vv data aaya oo sahi tha too abb uska use kar skate hai
    const {fullname, email, password, vehicle} =req.body;
    // iss email se koi captain already register hai kya 

     const iscaptainAlreadyExist =await captainModel.findOne({email});
     if (iscaptainAlreadyExist) {
        return res.status(400).json({message: 'Captain already exist'});
     }

    const bcrypt = require('bcrypt');
const hashedPassword = await bcrypt.hash(password, 10);

    const captain = await captainService.createCaptain({
         firstname: fullname.firstname,
        lastname: fullname.lastname,
        email,
        password: hashedPassword,
        color: vehicle.color,
        plate: vehicle.plate,
        capacity: vehicle.capacity,
        vehicleType: vehicle.vehicleType
    });

     const token = captain.generateAuthToken();
    res.status(201).json({token, captain});
}

module.exports.loginCaptain= async(req,res,next)=>{
     const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array() // agar oo doo chij jo router mai galt huwa too  reeor messgae dai dega 
        });
    }

    const {email,password} =req.body;

    const captain= await captainModel.findOne({email}).select('+password');
    if(!captain){
        return res.status(401).json({message:'Invalid email or passowrd'})
    }

     const isMatch = await captain.comparePassword(password); 
     if(!isMatch){
        return res.status(401).json({message: "Invalid email or passowrd"})
    }
    //agar password match hopo jata hai to ham tokken generate karenge
    const token = captain.generateAuthToken();
//token generate karne kai badd ham token koo bhej denge cookie mai
    res.cookie('token', token);

    res.status(201).json({token, captain});
}

module.exports.getCaptainProfile= async(req,res,next)=>{
    res.status(200).json({captain:req.captain});
} 

module.exports.logoutCaptain= async(req,res,next)=>{
    
     const token = req.cookies.token || req.headers.authorization?.split(' ')[1];
      await blackListTokenModel.create({token})
       res.clearCookie('token');
       res.status(200).json({message:'Loggedout successfully'});
    }