import bcrypt from 'bcryptjs'; import jwt from 'jsonwebtoken'; import User from '../models/User.js';
const safe=u=>({id:u.id,name:u.name,email:u.email,role:u.role});
export async function login(req,res){const {email,password}=req.body; const u=await User.findOne({email:email?.toLowerCase()}); if(!u||!u.active||!await bcrypt.compare(password||'',u.passwordHash))return res.status(401).json({message:'Invalid email or password'}); res.json({token:jwt.sign({id:u.id},process.env.JWT_SECRET,{expiresIn:'8h'}),user:safe(u)});}
export const me=(req,res)=>res.json(safe(req.user));
export async function googleLogin(req,res){res.status(501).json({message:'Google identity-token verification is configured for production deployment.'});}
