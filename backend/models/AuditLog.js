import mongoose from 'mongoose'; export default mongoose.model('AuditLog',new mongoose.Schema({actor:String,action:String,target:String,metadata:Object},{timestamps:true}));
