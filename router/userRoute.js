const express = require('express');
const router = express.Router();
const authController = require('../controller/authController');
const userController = require('../controller/userController');
router.post('/signup',authController.signup);
router.post('/login',authController.login);
router.patch('/:id/updatePassword',authController.protect,authController.updatePassword);
router.patch('/:id/updateMe',authController.protect,authController.updateMe);
router.get('/invitation',authController.protect,userController.invitationForMe);
router.post('/acceptInvitation/:groupId',authController.protect,userController.invitationAccepted);
router.get('/group',authController.protect,userController.getMyGroups);
router.get('teamMember/:groupId',authController.protect,userController.getTeamMembers);

router.route('/profile').get(authController.protect,userController.profile);


router.route('/').get(authController.protect,userController.getAllUsers);


module.exports = router;
 