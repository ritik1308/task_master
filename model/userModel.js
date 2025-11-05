const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minlength:[8,"password must have atleast 8 characters"],
        trim:true,
        select:false
    },
    confirmPassword:{
        type:String,
        required:true,
        trim:true,
        validate:{
            validator:function(){
                return this.password === this.confirmPassword
            },
            message:"password and confirm password must be same"
        }
    },
    invitation:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Group"
    }],
    invitationAccepted:[],
    createdAt:{
        type:Date,
        default:Date.now
    }
    //created at

},{
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
});

userSchema.pre('save', async function(next){
    if(!this.isModified('password')){
        return next();
    }
    this.password= await bcrypt.hash(this.password,12);
    this.confirmPassword=undefined;
    next();

})
userSchema.methods.correctPassword = async function(candidatePassword,userPassWord){
    return await bcrypt.compare(candidatePassword,userPassWord);
}
const User = mongoose.model("User",userSchema);
module.exports = User;