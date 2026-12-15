import mongoose from 'mongoose';
export default mongoose.model('SystemSetting',new mongoose.Schema({key:{type:String,unique:true},value:mongoose.Schema.Types.Mixed,updatedBy:String},{timestamps:true}));
