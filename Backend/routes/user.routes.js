const express = require('express')
const router = express.Router();
const {body} =require("express-validator")
const userController= require('../controllers/user.controller')
 const authMiddleware = require('../middlewares/auth.middleware')

router.post('/register', 
    [// jab oo register par cluck karega too oo validate karega express see body mai jja kai
    body('email').isEmail().withMessage("Invalid Email"), // body kai nadr joo vv email aayega usko check kar loo kii oo email hai or agr nahi huwa too withmessage dai doge
    body('fullname.firstname').isLength({min:3}).withMessage("first name must be at least 3 characters long"),
    body('password').isLength({min:6}).withMessage("password must be at least 6 characters"),
],
userController.registerUser
);
//abb  user ka login route
router.post('/login',[
    body('email').isEmail().withMessage("Invalid Email"),
    body('password').isLength({min:6}).withMessage("password must be at least 6 characters"),
],
userController.loginUser
);
//abb user ka  profile route
router.get('/profile',authMiddleware.authUser, userController.getUserProfile)

// abb  user logout kai liye 
router.get('/logout', authMiddleware.authUser, userController.logoutUser)



module.exports= router;