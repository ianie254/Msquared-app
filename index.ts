import {router,json,requireAuth} from '@appdeploy/sdk';
export const handler=router({
 'GET /api/health':[async()=>json({ok:true,service:'MSQUARED Boutique'})],
 'GET /api/session':[requireAuth(),async(ctx)=>json({userId:ctx.user!.userId,email:ctx.user!.email??null})]
});