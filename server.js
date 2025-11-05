const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();


const app =express();
app.use(express.json());
port =process.env.PORT||3000;
const errorController=require('./controller/errorController');

const DB =  process.env.MONGO_URI.replace('<db_password>',process.env.MONGO_PASSWORD);
mongoose.connect(DB).then(()=>{
    console.log("DB connection successful");
}).catch((err)=>{ 
    console.log("DB connection failed");
})
const userRoute = require('./router/userRoute');
const taskRoute = require('./router/taskRoute');
const groupRoute = require('./router/groupRoute');

app.use('/api/v1/group',groupRoute);
app.use('/api/v1/user',userRoute);
app.use('/api/v1/task',taskRoute);

app.use(errorController.Error);

app.listen(port,()=>{
    console.log("Server is running on Port 3000");
})
