const express= require('express');
const router = express.Router();
const {body, query} =require('express-validator') // body mai check karne kai liye
const rideController =require('../controllers/ride.controllers')
const authMiddleware= require('../middlewares/auth.middleware')


// aa 3 chij ka hoga user koun hai, destination , pick-up location kya hai ride kai liye
router.post('/create',
    authMiddleware.authUser ,//body('userId').isString().isLength({min:24, max:24}).withMessage('Invalid user Id'),
    body('pickup').isString().isLength({min:3}).withMessage('Invalid pickup address'),
    body('destination').isString().isLength({min:3}).withMessage('Invalid destination address'),
    body('vehicleType').isString().isIn(['auto','car', 'moto']).withMessage('Invalid vechile type'),
    rideController.createRide // kya kya chiye soo ham ridecontroller pai nahi yahi pai bol diye 
)
 
router.get('/get-fare',
    authMiddleware.authUser,
    query('pickup').isString().isLength({min:3}).withMessage('Invalid pickup'),
    query('destination').isString().isLength({min:3}).withMessage('Invalid destination'),

    rideController.getFare
)


router.post('/confirm',
    authMiddleware.authCaptain,
    body('rideId').isMongoId().withMessage('Invalid ride id'),
    body('otp').isString().isLength({min:6, max:6}).withMessage('Invalid OTP'),
    rideController.confirmRide
)

router.get('/start-ride',
    authMiddleware.authCaptain,
    query('rideId').isMongoId().withMessage('Invalid ride id'),
    query('otp').isString({min:6, max:6}).withMessage('Invalid OTP'),
    rideController.startRide
)

router.post('/end-ride',
    authMiddleware.authCaptain,
    body('rideId').isMongoId().withMessage('Invalid ride Id'),
    rideController.endRide
)


module.exports=router;