const mongoose = require('mongoose');   
const { create } = require('./userModel');
const teamMemberSchema = new mongoose.Schema({
    group:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Group",
        required:true
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User", 
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});
const TeamMember = mongoose.model("TeamMember",teamMemberSchema);
module.exports=TeamMember;