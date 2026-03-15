const captainController = require('../controllers/captain.controller');
const express = require('express');
const router = express.Router();
const { body } = require("express-validator")
const authMiddleware = require('../middlewares/auth.middleware');

router.post('/register', 
    [// jab oo register par click karega too oo validate karega express see body mai jja kai
    body('email').isEmail().withMessage("Invalid Email"), // body kai nadr joo vv email aayega usko check kar loo kii oo email hai or agr nahi huwa too withmessage dai doge
    body('fullname.firstname').isLength({min:3}).withMessage("first name must be at least 3 characters long"),
    body('password').isLength({min:6}).withMessage("password must be at least 6 characters"),
     body('vehicle.color').isLength({ min: 3 }).withMessage('Color must be at least 3 characters long'),
    body('vehicle.plate').isLength({ min: 3 }).withMessage('Plate must be at least 3 characters long'),
    body('vehicle.capacity').isInt({ min: 1 }).withMessage('Capacity must be at least 1'),
    body('vehicle.vehicleType').isIn([ 'car', 'motorcycle', 'auto' ]).withMessage('Invalid vehicle type')
],
captainController.registerCaptain
)
//abb  captain ka login route
router.post('/login', [
    ,[
        body('email').isEmail().withMessage("Invalid Email"),
        body('password').isLength({min:6}).withMessage("password must be at least 6 characters"),
    ],
    captainController.loginCaptain
]
),

//abb captain ka  profile route
router.get('/profile',authMiddleware.authCaptain, captainController.getCaptainProfile);

// abb  captain logout kai liye 
router.get('/logout',authMiddleware.authCaptain, captainController.logoutCaptain);

module.exports =router;
