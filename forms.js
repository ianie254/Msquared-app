export function dialog(title,body,save,toast){
const d=document.createElement('dialog');d.className='ms-dialog';
d.innerHTML=`<form><h2>${title}</h2>${body}<div><button type="button">Cancel</button><button class="primary">Save</button></div></form>`;
document.body.append(d);d.showModal();d.onclose=()=>d.remove();
d.querySelector('[type=button]').onclick=()=>d.close();
d.querySelector('form').onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;try{await save(new FormData(e.target));d.close()}catch(x){b.disabled=false;toast(x.message,true)}}}
export const input=(n,l,a='')=>`<label>${l}<input name="${n}" ${a}></label>`;
