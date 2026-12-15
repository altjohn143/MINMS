import AuditLog from '../models/AuditLog.js'; export const audit=(req,action,target,metadata={})=>AuditLog.create({actor:req.user?.email||'automation',action,target,metadata});
