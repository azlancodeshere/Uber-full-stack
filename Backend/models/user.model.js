const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const jwt = require ('jsonwebtoken') 



const userSchema = new mongoose.Schema({
    fullname:{
        firstname:{
        type:String,
        rerquired:true,
        minlength:[3, 'first name must be at least 3 characters long']
    },
    Lastname:{
        type:String,
        minlength:[3, 'Last name must be at least 3 characters long']
    },
},
 email:{
         type:String,
        rerquired:true,
        unique:true, 
        lowercase:true,
        minlength:[5, 'first name must be at least 3 characters long']
    },
       password:{ // isme ham jwt use karnge 
         type:String,
        rerquired:true,
        select:false, // agar user koo find karo gee too password wla filed nahi jaygega
       },

       socketId:{// use from live location or driver
        type:String,
       

       },
})

userSchema.methods.generateAuthToken = function(){ // token koo generate kar lenge
   const token= jwt.sign({_id:this._id}, process.env.JWT_SECRET, {expiresIn:"24h"})
    return token;
   /* const token = jwt.sign(
  { _id: this._id },
  "uber_super_secret_2026",   // 👈 hardcoded secret
  { expiresIn: "24h" }
)*/
}

userSchema.methods.comparePassword =async function (password){
    return await bcrypt.compare(password , this.password);
}

userSchema.statics.hashpassword =async function (password){
    return await bcrypt.hash(password, 10)
}

  module.exports = mongoose.model('user', userSchema);