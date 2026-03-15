// isme kya hai joo user kaa jitna vv hai oo sba isme likhenge mesnas kii kaise kam karega 
const  userModel =require ('../models/user.model')
const userService = require('../services/user.service')
const {validationResult} = require('express-validator')
const blackListTokenModel = require('../models/blacklistToken.model')
const bcrypt = require('bcrypt');

module.exports.registerUser = async (req, res, next)=>{// agar check karne mai dikkat aa vya too fir yaha pai usko sahi karenge
        
const errors = validationResult(req)
    if(!errors.isEmpty()){// agar un 3 mai see joo galat aa raha hai   too oo return mai mil jayga errers.array
        return res.status(400).json({errors:errors.array()});
        
    }

    const {fullname, email , password} = req.body;
     const isUserAlreadyExist = await userModel.findOne({email});
     if (isUserAlreadyExist) {
        return res.status(400).json({message:'User already exist'})
     }
    
     const bcrypt = require('bcrypt');
    // abb kya hai ki hame passowrd koo kabhi vv simple mai save nahhi kara sakte haI  isly uskop hasg mai save karenge
    const hashedPassword = await userModel.hashpassword(password);

    // abb kay hai kii cresteUser kar sakte hai or password koo hash kar sakte hai
    const user =await userService.createUser({
        fullname,
        email,
        password:hashedPassword
    });
    // abb token koo laynge aak trha see idcard jisme id ka access rahega 
    const token = user.generateAuthToken();
    res.status(201).json({token, user});

} 

// login kai liye 
module.exports.loginUser= async(req,res,next)=>{

    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array() // agar oo doo chij jo router mai galt huwa too  reeor messgae dai dega 
        })
    }

    const{email,password} =req.body
    // check kar rahe hai ki login katre time iss email see koi particular exist karta vv hai yuaa nahi
    const user = await userModel.findOne({email}).select('+password') //.select passowrd ka mtlb hai email kai sath aa passowrd sahi kya 

    if(!user) {
        return res.status(401).json({message: "Invalid email or passowrd"})
    }

    //aab email see too user exist karta hai aaab password sahi dala hai ki nahi soo dhekna hai
      //comparepassword function hamne usermodel kai andar bana kai rakha hai
    const isMatch = await user.comparePassword(password);

    if(!isMatch){
        return res.status(401).json({message: "Invalid email or passowrd"})
    }
    //agar password generte hoo jata hai too ham tokken generate karenge
const token = user.generateAuthToken();

    res.cookie('token', token);

    res.status(201).json({token, user});
}
// profile sab kai liye middleware bannana padega 
module.exports.getUserProfile = async(req,res,next)=>{
    //profile page jo hai soo particular user koo dhikna chhiye uske liye middleware lagana hoga 

    res.status(200).json({user:req.user})
}


module.exports.logoutUser = async(req,res,next) =>{
    res.clearCookie('token') // clear cookie karna padega
    // abb token koo vv clear karna hoga 
    const token = req.cookies.token || (req.headers.authorization?.split(' ')[1]);
    
    await blackListTokenModel.create({token})
    res.clearCookie('token');
    res.status(200).json({message:'Logged out'})
    //token abhi vv user kai pass local storage mai hoga yaa kisi koo dai diya hoga too isse bachne kai liye middleware koo update karna hoga 
}