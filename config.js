// ═══════════════════════════════════════════
//  BOLDWEAR — Config & Shared Utilities
// ═══════════════════════════════════════════

const SB_URL = localStorage.getItem('bw_url') || 'https://kkbocqgxpmhmamsgbccb.supabase.co';
const SB_KEY = localStorage.getItem('bw_key') || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtrYm9jcWdxcG1obWFtc2diY2NiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5NDkyODIsImV4cCI6MjA5NjUyNTI4Mn0._IFzKHtNMxLh_rlIfHD0z-UH7VXney6vMNjDHfDQPak';
let sb = null;

function initSupabase(url, key) {
  const u = url || SB_URL, k = key || SB_KEY;
  if (!u || !k) return false;
  try {
    sb = window.supabase.createClient(u, k);
    localStorage.setItem('bw_url', u);
    localStorage.setItem('bw_key', k);
    return true;
  } catch(e) { return false; }
}
if (SB_URL && SB_KEY && window.supabase) initSupabase();

// ── Demo data ──
const DEMO_PRODUCTS = [
  { id:'p1', name:'Classic Black Tee', category:'tshirt', price:25000, description:'100% хөвөн, классик таслал.', sizes:['S','M','L','XL','XXL'], colors:['Хар','Цагаан','Саарал'], stock:50, images:[], active:true },
  { id:'p2', name:'Premium Polo', category:'polo', price:45000, description:'Корпорат хэрэгцээнд тохирсон polo.', sizes:['S','M','L','XL','XXL'], colors:['Цагаан','Цэнхэр','Хар'], stock:30, images:[], active:true },
  { id:'p3', name:'Street Oversized Tee', category:'tshirt', price:32000, description:'Street style oversize загвар.', sizes:['S','M','L','XL'], colors:['Хар','Саарал','Цэнхэр'], stock:40, images:[], active:true },
  { id:'p4', name:'Custom Print Tee', category:'custom', price:35000, description:'Таны дизайн хэвлэсэн tee.', sizes:['S','M','L','XL','XXL'], colors:['Цагаан','Хар','Шар'], stock:100, images:[], active:true },
  { id:'p5', name:'BJJ Gi White', category:'gi', price:120000, description:'Pearl weave, IBJJF баталгаатай.', sizes:['A1','A2','A3','A4'], colors:['Цагаан','Цэнхэр','Хар'], stock:20, images:[], active:true },
  { id:'p6', name:'Rashguard LS', category:'rashguard', price:55000, description:'Long sleeve, 4-way stretch.', sizes:['S','M','L','XL'], colors:['Хар','Цэнхэр','Улаан'], stock:35, images:[], active:true },
  { id:'p7', name:'Jogger Pants', category:'pants', price:65000, description:'Тав тухтай jogger, 100% хөвөн.', sizes:['S','M','L','XL','XXL'], colors:['Хар','Саарал','Цэнхэр'], stock:45, images:[], active:true },
  { id:'p8', name:'Snapback Cap', category:'cap', price:28000, description:'6-panel snapback, embroidery.', sizes:['Нэг хэмжээ'], colors:['Хар','Цагаан','Улаан'], stock:60, images:[], active:true },
  { id:'p9', name:'Athletic Hoodie', category:'hoodie', price:75000, description:'Fleece lined, kangaroo pocket.', sizes:['S','M','L','XL','XXL'], colors:['Хар','Саарал','Цэнхэр'], stock:25, images:[], active:true },
  { id:'p10', name:'BJJ Belt Blue', category:'belt', price:15000, description:'Цэнхэр бүс, 100% хөвөн.', sizes:['A1','A2','A3','A4'], colors:['Цэнхэр'], stock:40, images:[], active:true },
  { id:'p11', name:'Training Shorts', category:'shorts', price:38000, description:'Хөнгөн, хурдан хатдаг training shorts.', sizes:['S','M','L','XL'], colors:['Хар','Цэнхэр','Улаан'], stock:55, images:[], active:true },
  { id:'p12', name:'Athletic Socks 3-pack', category:'socks', price:18000, description:'3 ширхэг багц.', sizes:['S','M','L'], colors:['Цагаан','Хар'], stock:80, images:[], active:true },
];
const DEMO_ORDERS = [
  { id:'ord-001', user_id:'demo', customer_name:'Батболд Д.', customer_phone:'9911-2233', customer_email:'bat@mail.mn', customer_address:'СБД, 10-р хороо', items:[{name:'Classic Black Tee',qty:2,size:'L',color:'Хар',price:25000}], total_amount:50000, status:'delivered', payment_status:'paid', payment_method:'qpay', created_at:new Date(Date.now()-7*86400000).toISOString() },
  { id:'ord-002', user_id:'demo', customer_name:'Оюунсүрэн Б.', customer_phone:'9922-4455', customer_email:'oyun@mail.mn', customer_address:'БЗД, 5-р хороо', items:[{name:'BJJ Gi White',qty:1,size:'A2',color:'Цагаан',price:120000}], total_amount:120000, status:'processing', payment_status:'paid', payment_method:'qpay', created_at:new Date(Date.now()-2*86400000).toISOString() },
  { id:'ord-003', user_id:'demo', customer_name:'Энхбаяр Г.', customer_phone:'9933-6677', customer_email:'enkh@mail.mn', customer_address:'ХУД, 15-р хороо', items:[{name:'Rashguard LS',qty:2,size:'M',color:'Хар',price:55000}], total_amount:110000, status:'pending', payment_status:'unpaid', payment_method:'transfer', created_at:new Date().toISOString() },
];

// ── Cart ──
const Cart = {
  get(){ return JSON.parse(localStorage.getItem('bw_cart')||'[]'); },
  save(i){ localStorage.setItem('bw_cart',JSON.stringify(i)); },
  add(p,size,color,qty=1){
    const items=this.get();
    const k=`${p.id}-${size}-${color}`;
    const ex=items.find(i=>`${i.id}-${i.size}-${i.color}`===k);
    if(ex) ex.qty+=qty; else items.push({...p,size,color,qty});
    this.save(items); this.badge(); return items;
  },
  remove(idx){ const i=this.get(); i.splice(idx,1); this.save(i); this.badge(); },
  updateQty(idx,qty){ const i=this.get(); if(qty<1){this.remove(idx);return;} i[idx].qty=qty; this.save(i); this.badge(); },
  total(){ return this.get().reduce((s,i)=>s+i.price*i.qty,0); },
  count(){ return this.get().reduce((s,i)=>s+i.qty,0); },
  clear(){ localStorage.removeItem('bw_cart'); this.badge(); },
  badge(){
    const c=this.count();
    document.querySelectorAll('.cart-badge').forEach(el=>{
      el.textContent=c; el.style.display=c>0?'flex':'none';
    });
  }
};

// ── Auth ──
const Auth = {
  async getUser(){
    if(sb){ const {data}=await sb.auth.getSession(); return data?.session?.user||null; }
    return JSON.parse(localStorage.getItem('bw_demo_user')||'null');
  },
  async signOut(){ if(sb) await sb.auth.signOut(); localStorage.removeItem('bw_demo_user'); window.location.href='auth.html'; },
  demoLogin(u){ localStorage.setItem('bw_demo_user',JSON.stringify(u)); }
};

// ── DB ops ──
const DB = {
  async products(cat='all'){
    if(!sb) return cat==='all'?DEMO_PRODUCTS:DEMO_PRODUCTS.filter(p=>p.category===cat);
    try{
      let q=sb.from('products').select('*').eq('active',true);
      if(cat!=='all') q=q.eq('category',cat);
      const {data,error}=await q.order('created_at',{ascending:false});
      if(error) throw error;
      return data?.length?data:DEMO_PRODUCTS;
    }catch(e){ console.warn('DB.products error:',e.message); return DEMO_PRODUCTS; }
  },
  async productById(id){
    if(!sb) return DEMO_PRODUCTS.find(p=>p.id===id);
    try{ const {data}=await sb.from('products').select('*').eq('id',id).single(); return data; }
    catch{ return DEMO_PRODUCTS.find(p=>p.id===id); }
  },
  async createOrder(d){
    if(!sb){ const o={...d,id:'ORD-'+Date.now().toString().slice(-6),created_at:new Date().toISOString()}; DEMO_ORDERS.unshift(o); return o; }
    try{ const {data,error}=await sb.from('orders').insert([d]).select().single(); if(error) throw error; return data; }catch(e){throw e;}
  },
  async allOrders(){
    if(!sb) return DEMO_ORDERS;
    try{ const {data,error}=await sb.from('orders').select('*').order('created_at',{ascending:false}); if(error) throw error; return data?.length?data:DEMO_ORDERS; }
    catch(e){ console.warn('DB.allOrders error:',e.message); return DEMO_ORDERS; }
  },
  async updateOrder(id,data){
    if(!sb){ const o=DEMO_ORDERS.find(x=>x.id===id); if(o) Object.assign(o,data); return; }
    const {error}=await sb.from('orders').update(data).eq('id',id);
    if(error) throw error;
  },
  async addProduct(d){
    if(!sb){ DEMO_PRODUCTS.unshift({...d,id:'p'+Date.now(),active:true,images:d.images||[]}); return true; }
    try{ const {error}=await sb.from('products').insert([d]); if(error) throw error; return true; }catch(e){throw e;}
  },
  async deleteProduct(id){
    if(!sb){ const i=DEMO_PRODUCTS.findIndex(p=>p.id===id); if(i>-1) DEMO_PRODUCTS.splice(i,1); return; }
    const {error}=await sb.from('products').update({active:false}).eq('id',id);
    if(error) throw error;
  }
};

// ── Helpers ──
const fmt = n => Number(n||0).toLocaleString('mn-MN');
const fmtDate = d => new Date(d).toLocaleDateString('mn-MN',{year:'numeric',month:'short',day:'numeric'});
const CAT = {tshirt:'T-Shirt',polo:'Polo',hoodie:'Hoodie',pants:'Pants',shorts:'Shorts',cap:'Cap',socks:'Socks',gi:'BJJ Gi',rashguard:'Rashguard',belt:'Belt',custom:'Кастом'};
const STS = {pending:'Хүлээгдэж байна',paid:'Төлсөн',processing:'Боловсруулж байна',shipped:'Хүргэлтэнд',delivered:'Хүргэгдсэн',cancelled:'Цуцлагдсан'};
const STC = {pending:'#f59e0b',paid:'#22c55e',processing:'#3b82f6',shipped:'#8b5cf6',delivered:'#16a34a',cancelled:'#ef4444'};
const EMOJIS = {tshirt:'👕',polo:'👕',hoodie:'🧥',pants:'👖',shorts:'🩳',cap:'🧢',socks:'🧦',gi:'🥋',rashguard:'🩱',belt:'🥋',custom:'✏️'};

function showToast(msg,type=''){
  let el=document.getElementById('bw-toast');
  if(!el){
    el=document.createElement('div'); el.id='bw-toast';
    el.style.cssText='position:fixed;bottom:24px;right:24px;z-index:9999;background:#1a1a1a;border:1px solid #2a2a2a;border-left:3px solid #e63946;padding:13px 18px;border-radius:7px;font-size:13px;font-family:Inter,sans-serif;min-width:220px;max-width:340px;color:#f0f0eb;line-height:1.4;transform:translateY(80px);opacity:0;transition:all .28s;pointer-events:none;';
    document.body.appendChild(el);
  }
  el.textContent=msg;
  el.style.borderLeftColor=type==='ok'?'#22c55e':type==='warn'?'#f59e0b':'#e63946';
  el.style.transform='translateY(0)'; el.style.opacity='1';
  clearTimeout(el._t); el._t=setTimeout(()=>{el.style.transform='translateY(80px)';el.style.opacity='0';},2800);
}

function goTo(page){ window.location.href=page; }
function storeData(k,v){ sessionStorage.setItem('bw_'+k, typeof v==='object'?JSON.stringify(v):v); }
function getData(k){ try{return JSON.parse(sessionStorage.getItem('bw_'+k));}catch{return sessionStorage.getItem('bw_'+k);} }

async function handleProfileClick(){
  const u=await Auth.getUser();
  goTo(u?'profile.html':'auth.html');
}

// ── Shared CSS ──
const SHARED_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700&display=swap');
:root{
  --bg:#080808;--s1:#111;--s2:#181818;--s3:#1e1e1e;
  --b1:#1e1e1e;--b2:#282828;--b3:#333;
  --t:#f0f0eb;--m:#666;--m2:#999;
  --red:#e63946;--green:#22c55e;--blue:#3b82f6;--gold:#f59e0b;
  --fd:'Bebas Neue',sans-serif;--fb:'Inter',sans-serif;--r:6px;
}
*{margin:0;padding:0;box-sizing:border-box;}
body{background:var(--bg);color:var(--t);font-family:var(--fb);min-height:100vh;}
a{color:inherit;text-decoration:none;cursor:pointer;}
button{cursor:pointer;font-family:var(--fb);}
input,select,textarea{font-family:var(--fb);}
.bw-nav{position:sticky;top:0;z-index:100;background:rgba(8,8,8,.96);backdrop-filter:blur(12px);border-bottom:1px solid var(--b1);display:flex;align-items:center;justify-content:space-between;padding:0 40px;height:62px;}
.bw-nav-logo{font-family:var(--fd);font-size:26px;letter-spacing:3px;cursor:pointer;}
.bw-nav-logo span{color:var(--red);}
.bw-nav-links{display:flex;gap:28px;}
.bw-nav-links a{color:var(--m);font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;transition:color .2s;}
.bw-nav-links a:hover,.bw-nav-links a.active{color:var(--t);}
.bw-nav-actions{display:flex;align-items:center;gap:10px;}
.bw-nav-icon{background:var(--s2);border:1px solid var(--b2);color:var(--t);width:38px;height:38px;border-radius:50%;font-size:16px;display:flex;align-items:center;justify-content:center;transition:border-color .2s;}
.bw-nav-icon:hover{border-color:var(--b3);}
.bw-nav-cart{background:var(--red);color:#fff;border:none;padding:8px 18px;border-radius:5px;font-size:13px;font-weight:600;display:flex;align-items:center;gap:8px;transition:opacity .2s;}
.bw-nav-cart:hover{opacity:.85;}
.cart-badge{background:#fff;color:var(--red);border-radius:50%;width:18px;height:18px;font-size:10px;font-weight:800;align-items:center;justify-content:center;}
.btn{padding:12px 24px;border-radius:5px;font-size:13px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;border:none;transition:all .2s;display:inline-flex;align-items:center;justify-content:center;gap:8px;}
.btn-red{background:var(--red);color:#fff;}.btn-red:hover{opacity:.88;}
.btn-outline{background:none;border:1px solid var(--b2);color:var(--t);}.btn-outline:hover{border-color:var(--b3);}
.btn-sm{padding:8px 16px;font-size:11px;}
.f-group{display:flex;flex-direction:column;gap:6px;margin-bottom:16px;}
.f-label{font-size:10px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--m2);}
.f-label .req{color:var(--red);}
.f-input{background:var(--s2);border:1px solid var(--b2);color:var(--t);padding:11px 14px;border-radius:5px;font-size:14px;outline:none;transition:border-color .2s;width:100%;}
.f-input:focus{border-color:var(--red);}
.f-input.err{border-color:var(--red);background:rgba(230,57,70,.06);}
.f-err{font-size:11px;color:var(--red);display:none;margin-top:2px;}
.f-err.show{display:block;}
.f-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.card{background:var(--s1);border:1px solid var(--b1);border-radius:8px;}
.badge{display:inline-flex;align-items:center;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:600;}
.sec{padding:72px 40px;}
.sec-hd{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:40px;border-bottom:1px solid var(--b1);padding-bottom:20px;}
.sec-title{font-family:var(--fd);font-size:clamp(32px,4vw,52px);letter-spacing:2px;line-height:1;}
.sec-sub{font-size:11px;color:var(--m);letter-spacing:2px;text-transform:uppercase;margin-bottom:6px;}
.prod-card{background:var(--s1);border:1px solid var(--b1);border-radius:6px;overflow:hidden;cursor:pointer;transition:transform .2s,border-color .2s;}
.prod-card:hover{transform:translateY(-3px);border-color:var(--b2);}
.prod-card-img{aspect-ratio:3/4;background:var(--s2);display:flex;align-items:center;justify-content:center;font-size:72px;position:relative;overflow:hidden;}
.prod-card-img img{width:100%;height:100%;object-fit:cover;transition:transform .4s;}
.prod-card:hover .prod-card-img img{transform:scale(1.05);}
.prod-card-body{padding:16px;}
.prod-card-cat{font-size:10px;color:var(--m);letter-spacing:2px;text-transform:uppercase;margin-bottom:4px;}
.prod-card-name{font-size:15px;font-weight:600;margin-bottom:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.prod-card-foot{display:flex;align-items:center;justify-content:space-between;}
.prod-card-price{font-family:var(--fd);font-size:22px;color:var(--red);}
.prod-card-price span{font-size:11px;color:var(--m);}
.prod-card-add{background:var(--t);color:var(--bg);width:34px;height:34px;border-radius:50%;border:none;font-size:18px;display:flex;align-items:center;justify-content:center;transition:all .15s;}
.prod-card-add:hover{background:var(--red);color:#fff;transform:scale(1.1);}
.spinner{width:20px;height:20px;border:2px solid var(--b2);border-top-color:var(--red);border-radius:50%;animation:spin .6s linear infinite;}
@keyframes spin{to{transform:rotate(360deg);}}
.loading-box{display:flex;align-items:center;justify-content:center;gap:12px;padding:60px;color:var(--m);font-size:13px;}
.cart-overlay{display:none;position:fixed;inset:0;z-index:500;}
.cart-overlay.open{display:block;}
.cart-backdrop{position:absolute;inset:0;background:rgba(0,0,0,.7);backdrop-filter:blur(2px);}
.cart-panel{position:absolute;right:0;top:0;bottom:0;width:420px;max-width:100vw;background:var(--s1);border-left:1px solid var(--b1);display:flex;flex-direction:column;transform:translateX(100%);transition:transform .3s cubic-bezier(.4,0,.2,1);}
.cart-overlay.open .cart-panel{transform:translateX(0);}
.cart-hd{padding:22px 24px;border-bottom:1px solid var(--b1);display:flex;align-items:center;justify-content:space-between;}
.cart-hd-title{font-family:var(--fd);font-size:26px;letter-spacing:2px;}
.cart-close{background:var(--s2);border:1px solid var(--b2);color:var(--t);width:34px;height:34px;border-radius:50%;font-size:16px;}
.cart-close:hover{background:var(--red);border-color:var(--red);}
.cart-body{flex:1;overflow-y:auto;padding:14px 24px;}
.cart-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:var(--m);gap:10px;font-size:13px;}
.cart-item{display:flex;gap:14px;padding:14px 0;border-bottom:1px solid var(--b1);}
.cart-item-img{width:68px;height:76px;background:var(--s2);border-radius:4px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:28px;overflow:hidden;}
.cart-item-img img{width:100%;height:100%;object-fit:cover;}
.cart-item-info{flex:1;}
.cart-item-name{font-size:14px;font-weight:600;margin-bottom:3px;}
.cart-item-meta{font-size:11px;color:var(--m);margin-bottom:8px;}
.cart-item-row{display:flex;align-items:center;justify-content:space-between;}
.cart-item-price{font-family:var(--fd);font-size:20px;color:var(--red);}
.cart-qty{display:flex;align-items:center;gap:8px;}
.cqb{background:var(--s2);border:1px solid var(--b2);color:var(--t);width:26px;height:26px;border-radius:3px;font-size:14px;}
.cart-rm{background:none;border:none;color:var(--m);font-size:16px;padding:3px;}
.cart-rm:hover{color:var(--red);}
.cart-ft{padding:20px 24px;border-top:1px solid var(--b1);}
.cart-total-row{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:16px;}
.cart-total-lbl{font-size:12px;color:var(--m);letter-spacing:1px;text-transform:uppercase;}
.cart-total-amt{font-family:var(--fd);font-size:30px;}
.modal-ov{display:none;position:fixed;inset:0;z-index:400;background:rgba(0,0,0,.85);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:20px;}
.modal-ov.open{display:flex;}
.modal{background:var(--s1);border:1px solid var(--b1);border-radius:10px;max-width:800px;width:100%;max-height:90vh;overflow-y:auto;position:relative;}
@media(max-width:768px){
  .bw-nav{padding:0 16px;}
  .bw-nav-links{display:none;}
  .sec{padding:48px 20px;}
  .f-row{grid-template-columns:1fr;}
}`;