const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const jwt = require ('jsonwebtoken') 


const captainSchema = new mongoose.Schema({
    fullname:{
        firstname:{
            required:true,
            type:String,
             minlength:[3, 'first name must be at least 3 characters long']
        },
     lastname:{
        type:String,
        minlength:[3, 'Last name must be at least 3 characters long']
    },
},
    email:{
         type:String,
        required:true,
        unique:true, 
        lowercase:true,
        minlength:[5, 'first name must be at least 3 characters long']
    },

    password:{ // isme ham jwt use karnge 
         type:String,
        required:true,
        select:false, // agar user koo find karo gee too password wla filed nahi jaygega
       },

        socketId:{// use from live location or driver
        type:String,
       },

       //isme do or chij add hoga phela kii oo available hai ride lane kai liye or dusra vechile
       status:{
        type:String,
        enum:['active', 'inactive'],
        default:'inactive'
       },

       vehicle:{
        color:{
            type:String,
            required:true,
             minlength:[3, 'Last name must be at least 3 characters long']
        },

       plate:{
        type:String,
            required:true,
             minlength:[3, 'Last name must be at least 3 characters long']
        },

        capacity:{
            type:Number,
            required:true,
             min:[1, 'capacity must be at least 1']
        },
        
        vehicleType:{
            type:String,
            required:true,
            enum:['car', 'motorcycle', 'auto'],
        }
    },

    location: {
        ltd: { //lattitude
            type: Number,
        },
        lng: {//longitude 
            type: Number,
        }
    }
})


captainSchema.methods.generateAuthToken = function(){ // token koo generate kar lenge
    const token= jwt.sign({_id:this._id}, process.env.JWT_SECRET, {expiresIn:"24h"})
    return token;
}

captainSchema.methods.comparePassword =async function (password){
    return await bcrypt.compare(password , this.password);
}

captainSchema.statics.hashpassword =async function (password){
    return await bcrypt.hash(password, 10)
}


 module.exports = mongoose.model('captain', captainSchema);