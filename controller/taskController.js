const taskModel = require('../model/taskModel');
const { catchAsync } = require('../utils/catchAsync');
const appError = require('../utils/errorHandling');
const teamMemberModel = require('../model/teamModel');  


exports.createTask = catchAsync(async (req, res, next) => {
    const taskData={
        title:req.body.title,
        description:req.body.description,
        assignBy:req.user.id,
        status:req.body.status||'pending',
        dueDate:req.body.dueDate
    }
    if(!req.body.assignTo){
        taskData.assignTo=req.user.id;
    }
    const task = await taskModel.create(taskData);

    res.status(201).send({
        status: 'success',
        data: { task },
    });
});


exports.getAllTasks = catchAsync(async (req, res, next) => {
    const tasks = await taskModel
        .find()
        .populate('assignTo', 'name email')
        .populate('assignBy', 'name email');

    res.status(200).send({
        status: 'success',
        results: tasks.length,
        data: { tasks },
    });
});


exports.getTask = catchAsync(async (req, res, next) => {
    const task = await taskModel
        .findById(req.params.id)
        .populate('assignTo', 'name email')
        .populate('assignBy', 'name email');

    if (!task) return next(new appError('Task not found', 404));

    res.status(200).send({
        status: 'success',
        data: { task },
    });
});


exports.updateTask = catchAsync(async (req, res, next) => {
    const taskchk= await taskModel.findById(req.params.id);
    if(!taskchk){
        return next (new appError('Task not found',404));
    }
    if(taskchk.assignBy.toString()!==req.user.id){
        return next (new appError('You are not authorized to update this task',403));
    }
    console.log("body is",req.body);
    const allowed={
        title:req.body.title,
        description:req.body.description,
        dueDate:req.body.dueDate,
    }
    const task = await taskModel.findByIdAndUpdate(req.params.id, allowed, {
        new: true,
        runValidators: true,
    });

    if (!task) return next(new appError('Task not found', 404));

    res.status(200).send({
        status: 'success',
        data: { task },
    });
});


exports.deleteTask = catchAsync(async (req, res, next) => {
    const taskchk= await taskModel.findById(req.params.id);
    if(!taskchk){
        return next (new appError('Task not found',404));
    }
    if(taskchk.assignBy.toString()!==req.user.id){
        return next (new appError('You are not authorized to delete this task',403));
    }
    const task = await taskModel.findByIdAndDelete(req.params.id);

    if (!task) return next(new appError('Task not found', 404));

    res.status(204).send({
        status: 'success',
        data: null,
    });
});


exports.updateStatus = catchAsync(async (req, res, next) => {
    const { status } = req.body;

    if (!['pending', 'completed'].includes(status)) {
        return next(new appError('Invalid status value. Use "pending" or "completed".', 400));
    }

    const task = await taskModel.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true, runValidators: true }
    );

    if (!task) return next(new appError('Task not found', 404));

    res.status(200).send({
        status: 'success',
        data: { task },
    });
});


exports.taskAssignToOther= catchAsync(async(req,res,next)=>{
    const taskchk= await taskModel.findById(req.params.taskId); 
    if(!taskchk){
        return next (new appError('Task not found',404));
    }
    if(taskchk.assignBy.toString()!==req.user.id){      
        return next (new appError('You are not authorized to reassign this task',403));
    }  
    const group =await  teamMemberModel.findOne({
        user:req.body.assignTo,
        group:req.body.groupId
    });
    if(!group){
        return next (new appError('The user to whom you are trying to assign the task is not a member of the group',403));      
    }
    const task = await taskModel.findByIdAndUpdate(req.params.id,{assignTo:req.body.assignTo},{new:true,runValidators:true});
    if (!task) return next(new appError('Task not found', 404));    
    res.status(200).send({
        status: 'success',
        data: { task },
    });
}
);      