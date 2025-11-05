const mongoose = require('mongoose');
const reviewSchema = new mongoose.Schema({
    
    comment:{    
        type:String,
        trim:true

    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,    
        ref:"User", 
        required:true   
    },  
    task:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Task",
        required:true
    },      
    createdAt:{     
        type:Date,      
        default:Date.now    
    }
});
const Review = mongoose.model("Review",reviewSchema);
module.exports=Review;