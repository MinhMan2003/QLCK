/** Cloudflare Worker + Cron example. Set TELEGRAM_BOT_TOKEN as a Worker secret.
 * Store user subscriptions in D1/KV; never expose the token to the browser.
 */
export default { async fetch(request, env) { const url=new URL(request.url); if(request.method==='POST'&&url.pathname==='/test'){const {chatId}=await request.json();return sendTelegram(env,chatId,'🌸 HerCycle — Đây là tin nhắn kiểm tra kết nối thành công.');} return new Response('HerCycle reminder worker'); }, async scheduled(event,env,ctx){ctx.waitUntil(checkReminders(env));} };
async function sendTelegram(env,chatId,text){if(!env.TELEGRAM_BOT_TOKEN||!chatId)return new Response('Missing Worker secret or chatId',{status:400});let r=await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({chat_id:chatId,text})});return new Response(await r.text(),{status:r.status,headers:{'content-type':'application/json'}})}
async function checkReminders(env){/* Query D1/KV for users whose nextPeriod - reminderDays is today, then call sendTelegram. */}
