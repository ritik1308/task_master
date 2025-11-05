const userModel = require('../model/userModel');
const {catchAsync}=require('../utils/catchAsync');
const jwt = require('jsonwebtoken');
const {appError}=require('../utils/errorHandling');
const {promisify}= require('util');
const signingToken= async (id)=>{
    return jwt.sign({id:id},process.env.JWT_SECRET_KEY,{expiresIn:process.env.JWT_EXPIRES_IN});
}

exports.signup = catchAsync(async(req,res,next)=>{
    console.log("hello");
    const newuser = await userModel.create({
        name:req.body.name,
        email:req.body.email,
        password:req.body.password,
        confirmPassword:req.body.confirmPassword
    });
    // const token =  await jwt.sign({id:newuser._id},process.env.JWT_SECRET_kEY,{expiresIn:process.env.JWT_EXPIRES_IN});
    const token=  await signingToken(newuser._id);

    return res.status(201).send({
        status:"success",
        token
    })


})

exports.login =catchAsync(async(req,res,next)=>{
    const {email,password}=req.body;
    if(!email || !password){
        return next(new appError("please provide email and password",401));
    }
    const user = await userModel.findOne({email:email}).select('+password');
    console.log("here is user",user);
    if(!user || (!await user.correctPassword(password,user.password))){
        return next(new appError("incorrect email or password",401));
    }

    const token= await signingToken(user._id);
    return res.status(200).json({
        status:"success",
        token:token
    })
})
exports.protect=catchAsync(async(req,res,next)=>{
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')){
        token=req.headers.authorization.split(' ')[1];
    }
    if(!token){
        return next(new appError("you are not logged in! please log in to get access",401));
    }
    const decoded= await promisify(jwt.verify)(token,process.env.JWT_SECRET_KEY);
    const currentUser= await userModel.findById(decoded.id);    
    if(!currentUser){
        return next(new appError("the user belonging to this token does no longer exist",401));
    }
    req.user=currentUser;
    next();
})

exports.updatePassword = catchAsync(async(req,res,next)=>{
    const user = await userModel.findById(req.user.id).select('+password');
    if(!await user.correctPassword(req.body.currentPassword,user.password)){
        return next(new appError("your current password is wrong",401));
    }
    user.password=req.body.newPassword;
    user.confirmPassword=req.body.confirmPassword;
    await user.save();
    const token= await signingToken(user._id);
    return res.status(200).json({
        status:"success",
        token
    })  
})
const allwowedFields=(obj,...allowedFields)=>{
    const newObj={};
    Object.keys(obj).forEach(el=>{
        if(allowedFields.includes(el)){
            newObj[el]=obj[el];
        }
    })
    return newObj;
}
exports.updateMe = catchAsync(async(req,res,next)=>{
    if(req.body.password|| req.body.confirmPassword){
        return next(new appError("this route is not for password update. plase use /updatePassword",400));
    }
    const obj= allwowedFields(req.body,'name','email');
    const updatedUser= await userModel.findByIdAndUpdate(req.user.id,obj,{new:true,runValidators:true});
    return res.status(200).json({
        status:"success",
        data:{
            user:updatedUser
        }
    })  
})