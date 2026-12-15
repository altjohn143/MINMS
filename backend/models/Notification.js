import mongoose from 'mongoose';
export default mongoose.model('Notification',new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User'},title:String,body:String,type:{type:String,default:'info'},read:{type:Boolean,default:false},link:String},{timestamps:true}));
