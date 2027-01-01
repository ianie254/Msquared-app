import JsBarcode from 'jsbarcode';
import logo from './assets/logo.png';
const beep=()=>{try{const a=new AudioContext();for(let i=0;i<12;i++){const o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=160;g.gain.value=.03;o.connect(g).connect(a.destination);o.start(a.currentTime+i*.09);o.stop(a.currentTime+i*.09+.05)}setTimeout(()=>a.close(),1500)}catch{}};
export function showReceipt({sale,items,method,cashier,money,safe}){
const row=(l,v,c='')=>`<div class="r ${c}"><span>${l}</span><span>${v}</span></div>`;
const el=document.createElement('div');el.className='ms-receipt';el.setAttribute('role','dialog');el.setAttribute('aria-label','Receipt');
el.innerHTML=`<div class="printer"><div class="slot"></div><div class="feed"><article class="paper"><img src="${logo}" alt="M Squared Boutique"><b>M SQUARED BOUTIQUE</b>${row('Receipt',safe(sale.receipt_number))}${row('Date',new Date().toLocaleString('en-KE',{timeZone:'Africa/Nairobi'}))}${row('Served by',safe(cashier))}<hr>${items.map(x=>row(`${x.qty} × ${safe(x.name)}`,money(x.price*x.qty))).join('')}<hr>${row('Subtotal',money(sale.subtotal))}${Number(sale.discount)?row('Discount','-'+money(sale.discount)):''}${row('Total',money(sale.total),'total')}${row('Paid by',{cash:'Cash',mpesa:'M-Pesa',card:'Card',bank_transfer:'Bank transfer'}[method])}<div class="stamp">Paid</div><svg></svg><p>Thank you for shopping with us.</p></article></div><div class="actions"><button data-a="print">Print receipt</button><button data-a="close">New sale</button></div></div>`;
document.body.append(el);JsBarcode(el.querySelector('svg'),sale.receipt_number,{format:'CODE128',width:1,height:40,fontSize:10,margin:0});beep();
el.querySelector('[data-a=print]').onclick=()=>window.print();
el.querySelector('[data-a=close]').onclick=()=>{el.classList.add('torn');setTimeout(()=>el.remove(),450)}}
