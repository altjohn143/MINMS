import mongoose from 'mongoose';
const schema = new mongoose.Schema({name:String,email:{type:String,unique:true,lowercase:true},role:{type:String,enum:['editor','chief_editor','management','mis']},active:{type:Boolean,default:true},passwordHash:String},{timestamps:true});
export default mongoose.model('User',schema);
