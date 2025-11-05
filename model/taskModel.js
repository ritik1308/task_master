const mongoose = require('mongoose');
const taskSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        trim:true,

    },
    description:{
        type:String,
        required:true,
        trim:true,
    },
    dueDate:{
        type:Date,
        required:true,
    },
    status:{
        type:String,
        enum:{
            values:["pending","completed"],
            message:"status can either be pending or completed"
        },
        default:"pending"
    },
    assignTo:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    assignBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",

    }
})
const Task = mongoose.model("Task",taskSchema);
module.exports=Task;