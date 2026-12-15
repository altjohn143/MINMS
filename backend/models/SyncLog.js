import mongoose from 'mongoose'; export default mongoose.model('SyncLog',new mongoose.Schema({source:String,status:String,message:String,processed:Number},{timestamps:true}));
