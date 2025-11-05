const appError = require('../utils/errorHandling');
const developmentError=(err,res)=>{
    return res.status(err.statusCode).send({
        status:err.status,
        error:err,
        messae:err.message,
        stack:err.stack
    })
}

exports.Error=(err,req,res,next)=>{
    err.statusCode=err.statusCode||500;

    if( process.env.NODE_ENV==='development'){
        console.log("Error",err);
        console.log("Error Message",err.message);
        developmentError(err,res)
    }
    else if(NODE_ENV==="production"){
        productionError(err,res);
    }
}