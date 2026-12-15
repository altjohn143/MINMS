import mongoose from 'mongoose';
export default mongoose.model('Reporter',new mongoose.Schema({name:String,email:{type:String,unique:true,lowercase:true},authorized:{type:Boolean,default:true},categories:[String],notes:String},{timestamps:true}));
