const mongoose = require('mongoose');
const userModel = require('./userModel');
const groupSchema = new mongoose.Schema({
    name:{
        type:String, 
        required:true,
        trim:true,
        unique:true
    },  
    members:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"      
            
    }],
    description:{
        type:String,
        trim:true   
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,    
        ref:"User",
        required:true
    },      
    createdAt:{
        type:Date,      
        default:Date.now
    }
});
groupSchema.post('save',async function(doc){
    await userModel.updateMany(
        {_id:{$in:doc.members}},
        {$addToSet:{invitation:doc._id}}
    );
    

})
const Group = mongoose.model("Group",groupSchema);
module.exports=Group;