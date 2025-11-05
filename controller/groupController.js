const groupModel = require('../model/groupModel');
const{catchAsync}= require('../utils/catchAsync');
const appError = require('../utils/errorHandling');
const userModel = require('../model/userModel');

exports.createGroup= catchAsync(async(req,res,next)=>{
    const groupData={
        name:req.body.name, 
        description:req.body.description,
        createdBy:req.user.id,
        members:req.body.members||[],
        createdBy:req.user.id
    }
    const group = await groupModel.create(groupData);       
    res.status(201).send({
        status: 'success',
        data: { group },
    });
}   );  

exports.isInvitationAccepted= catchAsync(async(req,res,next)=>{   
    const user= await userModel.findById(req.user.id);
    if(!user){
        return next(new appError("no user found with this id",404));
    }               
    if(!user.invitation.includes(req.params.id)){
        return next(new appError("no such invitation found",404));
    }   
    const inv=user.invitationAccepted.find(inviteId=> inviteId.toString()===req.params.id);
    if(inv){
        return next(new appError("invitation already accepted",400));
    }
    user.invitationAccepted.push(req.params.id);
    user.invitation= user.invitation.filter(inviteId=> inviteId.toString()!==req.params.id);
    await user.save({validateBeforeSave:false});        
    return res.status(200).send({
        status:"success",
        message:"invitation accepted successfully"
    })  
});
