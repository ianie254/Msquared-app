import {createElement,Eye,EyeOff,Mail,Lock} from 'lucide';
import logo from './assets/logo.png';
import './ms.css';
export const needsPassword=/type=(recovery|invite)/.test(location.hash);
const icon=i=>createElement(i,{width:18,height:18,'aria-hidden':'true'}).outerHTML;
const field=(name,label,type,auto,i)=>`<label for="${name}">${label}</label><div class="field">${icon(i)}<input id="${name}" name="${name}" type="${type}" autocomplete="${auto}" required ${type==='password'?'minlength="6"':''}>${type==='password'?`<button type="button" class="eye" data-for="${name}" aria-label="Show password" title="Show password">${icon(Eye)}</button>`:''}</div>`;
export function showAuth(root,supabase,done,message='',mode='login'){
const title={login:'Sign in',forgot:'Reset your password',reset:'Set a new password'}[mode];
const fields={login:field('email','Email','email','username',Mail)+field('password','Password','password','current-password',Lock),forgot:field('email','Email','email','username',Mail),reset:field('password','New password','password','new-password',Lock)+field('confirm','Confirm password','password','new-password',Lock)}[mode];
root.innerHTML=`<main class="ms-auth"><section class="ms-brand"><img src="${logo}" alt="M Squared Boutique"><p>Staff workspace</p></section><form><h1>${title}</h1><p class="msg" role="alert"></p>${fields}<p class="caps" hidden>Caps Lock is on</p><button class="go">${mode==='forgot'?'Send reset link':mode==='reset'?'Save password':'Sign in'}</button>${mode==='reset'?'':`<button type="button" class="link">${mode==='login'?'Forgot password?':'Back to sign in'}</button>`}<small>Access is by invitation from the shop owner.</small></form></main>`;
const form=root.querySelector('form'),msg=form.querySelector('.msg'),go=form.querySelector('.go');msg.textContent=message;
form.querySelectorAll('.eye').forEach(b=>b.onclick=()=>{const x=form.elements[b.dataset.for],show=x.type==='password';x.type=show?'text':'password';b.innerHTML=icon(show?EyeOff:Eye);b.title=show?'Hide password':'Show password';b.setAttribute('aria-label',b.title)});
form.onkeyup=e=>{if(e.getModifierState)form.querySelector('.caps').hidden=!e.getModifierState('CapsLock')};
form.querySelector('.link')?.addEventListener('click',()=>showAuth(root,supabase,done,'',mode==='login'?'forgot':'login'));
form.onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(form));
if(mode==='reset'&&v.password!==v.confirm){msg.textContent='The two passwords do not match.';return}
go.disabled=true;msg.textContent='';
try{const {error}=mode==='login'?await supabase.auth.signInWithPassword({email:v.email.trim(),password:v.password}):mode==='forgot'?await supabase.auth.resetPasswordForEmail(v.email.trim(),{redirectTo:location.origin}):await supabase.auth.updateUser({password:v.password});
if(error)throw error;
if(mode==='forgot')msg.textContent='If that email has an account, a reset link is on its way.';
else{history.replaceState(null,'',location.pathname);await done()}}
catch(x){msg.textContent=/invalid login/i.test(x.message)?'Email or password is incorrect.':/fetch|network/i.test(x.message)?'No connection. Check your internet and try again.':x.message}
go.disabled=false}}
