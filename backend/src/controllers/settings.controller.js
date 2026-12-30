import { StoreSetting, AuditLog } from '../models/index.js';
import { ok } from '../utils/response.js';

const DEFAULT_SOCIAL_LINKS = { instagram: 'https://instagram.com/jaiswalsales', facebook: 'https://facebook.com/jaiswalsales', twitter: 'https://x.com/jaiswalsales', youtube: 'https://youtube.com/@jaiswalsales' };

export async function publicSettings(req,res){const rows=await StoreSetting.find({key:{$in:['storeName','deliveryFee','freeDeliveryThreshold','minimumOrder','socialLinks','phone','email','address']}});const settings=Object.fromEntries(rows.map(r=>[r.key,r.value]));settings.socialLinks=settings.socialLinks||DEFAULT_SOCIAL_LINKS;return ok(res,{settings});}
export async function adminSettings(req,res){const rows=await StoreSetting.find().sort({key:1});const settings=Object.fromEntries(rows.map(r=>[r.key,r.value]));settings.socialLinks=settings.socialLinks||DEFAULT_SOCIAL_LINKS;return ok(res,{settings});}
export async function updateSettings(req,res){const allowed=['storeName','deliveryFee','freeDeliveryThreshold','minimumOrder','phone','email','address','businessHours','paymentMethods','upiQrEnabled','socialLinks'];const entries=Object.entries(req.body.settings||{}).filter(([key])=>allowed.includes(key));for(const [key,value] of entries)await StoreSetting.findOneAndUpdate({key},{$set:{value}},{upsert:true,new:true});await AuditLog.create({actor:req.user.id,action:'store.settings.update',entity:'StoreSetting',details:{keys:entries.map(([key])=>key)}});return adminSettings(req,res);}
