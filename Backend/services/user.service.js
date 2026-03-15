const userModel =require('../models/user.model')



module.exports.createUser =async ({//create hone kai liye kya kay chhiye
    fullname, email, password
}) =>{
    if(!fullname ||!fullname.firstname || !email || !password){// aa 3 chiye hee chiye hee chiye agr aa 3 nahi milte hai too
        throw new Error("all fields are required")
    }
    //agar aisa nahi hota hai too naya user create kar denge
    const user =  userModel.create({
        fullname,
        email,
        password
    })
    return user;
}