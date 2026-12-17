import mongoose from 'mongoose';
const driveLink = new mongoose.Schema({url:{type:String,required:true},fileId:String,name:String,mimeType:String},{_id:false});
const driveFolder = new mongoose.Schema({id:String,url:String,name:String},{_id:false});
const comment = new mongoose.Schema({body:String,author:{type:mongoose.Schema.Types.ObjectId,ref:'User'},createdAt:{type:Date,default:Date.now}},{_id:false});
const revision = new mongoose.Schema({requestedAt:Date,requestedBy:{type:mongoose.Schema.Types.ObjectId,ref:'User'},feedback:String,deadline:Date,resubmittedAt:Date},{_id:false});
const schema = new mongoose.Schema({referenceId:{type:String,unique:true,index:true},gmailMessageId:{type:String,sparse:true,unique:true},gmailThreadId:String,source:{type:String,enum:['gmail','demo'],default:'gmail'},reporter:{name:String,email:String},title:String,originalContent:String,editedContent:String,category:String,driveLinks:[driveLink],driveFolder:driveFolder,status:{type:String,default:'new'},assignedEditor:{type:mongoose.Schema.Types.ObjectId,ref:'User'},comments:[comment],revisions:[revision],approval:{approvedBy:{type:mongoose.Schema.Types.ObjectId,ref:'User'},approvedAt:Date},cms:{status:{type:String,default:'not_ready'},history:[{at:Date,by:String,action:String}]},submittedAt:Date},{timestamps:true});
export default mongoose.model('Submission',schema);
