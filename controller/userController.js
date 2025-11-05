const userModel = require('../model/userModel');
const{catchAsync}= require('../utils/catchAsync');
const appError = require('../utils/errorHandling');
const TeamMember = require('../model/teamModel');
exports.profile= catchAsync(async(req,res,next)=>{
    const user= await userModel.findById(req.user.id);
    if(!user){
        return next(new appError("no user found with this id",404));
    }

    return res.status(200).json({
        status:"success",
        data:{
            user
        }
    })
})
exports.getAllUsers= catchAsync(async(req,res,next)=>{  
    const users= await userModel.find();
    console.log("users are",users);
    return res.status(200).send({
        status:"success",
        results:users.length,   
        data:{  
            users
        }
    })

});
exports.invitationForMe= catchAsync(async(req,res,next)=>{  
    console.log("user id is",req.user.id);
    const user= await userModel.findById(req.user.id).populate('invitation','name description ');
    if(!user){
        return next(new appError("no user found with this id",404));
    } 

    return res.status(200).send({
        status:"success",
        data:{  
            user,
            invitations:user.invitation
        }
    })  
});       
                    

exports.invitationAccepted= catchAsync(async(req,res,next)=>{   
    const user= await userModel.findById(req.user.id);
    console.log("user is",user);
    if(!user){
        return next(new appError("no user found with this id",404));
    }               
    if(!user.invitation.includes(req.params.groupId)){
        return next(new appError("no such invitation found",404));
    }   
    console.log("invitation accepted",user.invitationAccepted); 
    if(user.invitationAccepted.length>0){
    const inv= await user.invitationAccepted.find(inviteId=> inviteId.toString()===req.params.id);
    if(inv){
        return next(new appError("invitation already accepted",400));
    }
    }
    user.invitationAccepted.push(req.params.id);
    const team =await TeamMember.create({
        user:req.user.id,
        group:req.params.groupId,
        
    }); 
    console.log(team);
    user.invitation= user.invitation.filter(inviteId=> inviteId.toString()!==req.params.id);
    await user.save({validateBeforeSave:false});        
    return res.status(200).send({
        status:"success",
        message:"invitation accepted successfully"
    })  
});

exports.getMyGroups= catchAsync(async(req,res,next)=>{  
    const teamMembers= await TeamMember.find({user:req.user.id}).populate('user','name email').populate('group','name description');
    if(!teamMembers){
        return next(new appError("no team members found for this user",404));
    }           
    return res.status(200).send({
        status:"success",
        results:teamMembers.length,
        data:{      

            teamMembers 

        }
    })  
});

exports.getTeamMembers= catchAsync(async(req,res,next)=>{  
    const teamMembers= await TeamMember.find({group:req.params.groupId}).populate('user','name email').populate('group','name description');        

    if(!teamMembers){   

        return next(new appError("no team members found for this group",404));          
    }
    return res.status(200).send({
        status:"success",
        results:teamMembers.length,
        data:{          
            teamMembers

        }
    })  
}   );  