const userModel=require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt =require('jsonwebtoken');
const blackListTokenModel = require('../models/blacklistToken.model');
const captainModel =require('../models/captain.model')

// abb middleware bano kiiuser authenticate hai kii nahi
module.exports.authUser = async(req,res,next)=>{
    // aab authUser middleware bana kai token chiye ot token doo jagha see milta hai -> cookies and header
    


    const token= req.cookies.token || req.headers?.authorization?.split(' ')[1];

   
    if (!token) {
        return res.status(401).json({message:'Unauthorized'});
    }
    
    // abb token check hoga kii user kai pass too nhi hai 
    const isBlacklisted = await blackListTokenModel.findOne({token:token})

    if (isBlacklisted) {
        return res.status(401).json({message:'Unauthorized'});
    }

        // abb token koo decoded karte hai joo try and catch mai jayega
    try {
        
        const decoded= jwt.verify(token, process.env.JWT_SECRET);
        //aab token koo decode karne kai badd hamko sirf id milega kyu kii user.model mai hamne token mai sirf id diya hai
        const user =await userModel.findById(decoded._id)

        // set kar dnege
        req.user= user;

        // aab calll kar denge 
        return next();

    } catch (err) {
        return res.status(401).json({message:'Unauthorized'});
    }
}


module.exports.authCaptain = async(req,res,next)=>{
     const token= req.cookies.token || req.headers?.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({message:'Unauthorized'});
    }
   

 const isBlacklisted = await blackListTokenModel.findOne({token:token})

    if (isBlacklisted) {
        return res.status(401).json({message:'Unauthorized'});
    }
    

    try {
        const decoded= jwt.verify(token, process.env.JWT_SECRET);
        const captain =await captainModel.findById(decoded._id)
        req.captain =captain;
        
        return next();
    } catch (err) {
        return res.status(401).json({message:'Unauthorized'});
    }
}