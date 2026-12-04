import {initLanguage} from './language.js';
const products=[
 {id:'daily-dew',name:'Daily Dew',type:'Everyday gel cleanser',category:'cleanse',price:649,size:'150 ml',image:0,tag:'THE FRESH START',description:'A fresh start for your face. A light, rinse-off gel for your everyday cleanse.',ingredients:'Concept formula: glycerin, aloe leaf juice, mild cleansing agents. Final INCI list to be confirmed.',use:'Massage onto damp skin, then rinse. Morning or evening. Follow with your hydration step.'},
 {id:'plump-up',name:'Plump Up',type:'Hydrating face serum',category:'hydrate',price:899,size:'30 ml',image:1,tag:'A TALL DRINK',description:'Your daily drink of water. A lightweight serum made for the hydration step in your routine.',ingredients:'Concept formula: hyaluronic acid, glycerin, panthenol. Final INCI list to be confirmed.',use:'Pat a few drops onto clean, slightly damp skin. Follow with moisturiser and daytime sunscreen.'},
 {id:'soft-reset',name:'Soft Reset',type:'Everyday face cream',category:'hydrate',price:799,size:'50 g',image:2,tag:'COMFORT ZONE',description:'A soft landing for your skin. An everyday face cream for the final, feel-good layer.',ingredients:'Concept formula: squalane, ceramides, glycerin. Final INCI list to be confirmed.',use:'Smooth a small amount over your face and neck after serum. Use morning or evening.'},
 {id:'day-shield',name:'Day Shield',type:'Daily sunscreen · SPF 50 concept',category:'protect',price:749,size:'50 g',image:3,tag:'DAYTIME ESSENTIAL',description:'The daytime finish to your routine. A sunscreen concept designed to sit on your everyday shelf.',ingredients:'UV filters and full ingredient list to be confirmed. SPF 50 is a concept label, not a tested protection claim.',use:'For any real sunscreen, follow its verified label directions and reapplication guidance. This concept product is not for sale.'}
];
const $=(q,root=document)=>root.querySelector(q);
const $$=(q,root=document)=>[...root.querySelectorAll(q)];
const currencyFormat=new Intl.NumberFormat('en',{style:'currency',currency:'ILS',currencyDisplay:'narrowSymbol',maximumFractionDigits:0});
const money=n=>currencyFormat.format(n);
const getProduct=id=>products.find(p=>p.id===id);
let bag={};
try{const saved=JSON.parse(localStorage.getItem('forme-bag')||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved))for(const p of products){const n=saved[p.id];if(Number.isInteger(n)&&n>0)bag[p.id]=Math.min(n,10);}}catch{}

function latinDigits(value){return String(value).replace(/[٠-٩]/g,char=>String(char.charCodeAt(0)-0x0660)).replace(/[۰-۹]/g,char=>String(char.charCodeAt(0)-0x06f0));}
function formatPalestinePhone(value){let digits=latinDigits(value).replace(/\D/g,'');if(digits.startsWith('970')&&digits.length>9)digits=digits.slice(3);digits=digits.replace(/^0/,'');return digits?'+970 '+digits:'';}
const arabicSearchAliases={'daily-dew':'غسول منظف جل تنظيف ديلي ديو','plump-up':'سيروم ترطيب مرطب بلومب اب','soft-reset':'كريم ترطيب مرطب سوفت ريسيت','day-shield':'واقي شمس حماية داي شيلد'};
function normalSearch(value){return String(value).toLowerCase().replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').trim();}
document.addEventListener('input',event=>{if(!event.target.matches('[data-palestine-phone]'))return;const raw=event.target.value;let digits=latinDigits(raw).replace(/\D/g,'');if(raw.trim().startsWith('+970'))digits=digits.slice(3);if(event.target.value!==digits)event.target.value=digits;});

let activeFilter='all';let activeSort='featured';let toastTimer;
const bagCount=()=>Object.values(bag).reduce((a,b)=>a+b,0);
const bagTotal=()=>Object.entries(bag).reduce((sum,[id,n])=>sum+getProduct(id).price*n,0);
function notify(message){const el=$('#toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),2800);}
function saveBag(){try{localStorage.setItem('forme-bag',JSON.stringify(bag));}catch{}$('#bag-count').textContent=bagCount();$('#bag-open').setAttribute('aria-label',`Open bag, ${bagCount()} items`);renderBag();}
function addToBag(id,quantity=1){if(!getProduct(id))return;const before=bag[id]||0;bag[id]=Math.min(10,before+quantity);saveBag();notify(before===10?'You have the maximum of 10 in your bag.':`${getProduct(id).name} added to your bag.`);}
function photo(p,extra=''){return `<div class="product-photo p${p.image} ${extra}" role="img" aria-label="${p.name} skincare packaging"></div>`;}
function renderProducts(){let list=products.filter(p=>activeFilter==='all'||p.category===activeFilter);if(activeSort==='price-low')list.sort((a,b)=>a.price-b.price);if(activeSort==='price-high')list.sort((a,b)=>b.price-a.price);$('#products').innerHTML=list.map(p=>`<article class="product-card"><div class="product-visual"><a class="product-image-button" href="?product=${p.id}" data-product="${p.id}" aria-label="View ${p.name}">${photo(p)}</a><span class="product-tag">${p.tag}</span><button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div><div class="product-info"><div class="product-topline"><a class="product-name" href="?product=${p.id}" data-product="${p.id}">${p.name}</a><span class="product-price">${money(p.price)}</span></div><p class="product-desc">${p.type}</p><p class="product-meta">${p.size} · YOUR DAILY ${p.category==='cleanse'?'CLEAN SLATE':p.category==='hydrate'?'HYDRATION':'FINISH'}</p></div></article>`).join('');}
function openDialog(id){const el=$(id);if(!el.open)el.showModal();}
const productPageDetails = {
  'daily-dew': {
    category:'Cleanse', texture:'Gel cleanser', moment:'Morning or evening',
    ingredientNames:['Glycerin','Aloe leaf juice','Mild cleansing agents'],
    steps:[['Start with damp skin.','Wet your face before applying the cleanser.'],['Massage gently.','Work the gel over your face with your fingertips.'],['Rinse and continue.','Rinse off, then follow with your hydration step.']]
  },
  'plump-up': {
    category:'Hydrate', texture:'Lightweight serum', moment:'After cleansing',
    ingredientNames:['Hyaluronic acid','Glycerin','Panthenol'],
    steps:[['Cleanse first.','Start with clean, slightly damp skin.'],['Pat it in.','Pat a few drops over your face.'],['Finish your routine.','Follow with moisturiser and daytime sunscreen.']]
  },
  'soft-reset': {
    category:'Moisturise', texture:'Face cream', moment:'After serum',
    ingredientNames:['Squalane','Ceramides','Glycerin'],
    steps:[['Start with your base.','Use after cleansing and your serum step.'],['Smooth it on.','Apply a small amount over your face and neck.'],['Make it your daily.','Use in your morning or evening routine.']]
  },
  'day-shield': {
    category:'Protect', texture:'Sunscreen concept', moment:'Daytime routine',
    ingredientNames:[],
    steps:[['Check the final label.','Use a sunscreen with verified protection and directions.'],['Apply as directed.','Follow the amount and application directions on its label.'],['Follow reapplication guidance.','Use the reapplication instructions on the final product.']]
  }
};
const productPhotoViews = [
  {label:'Front',className:'',description:'front packaging'},
  {label:'Detail',className:'gallery-angle',description:'angled packaging detail'},
  {label:'In context',className:'gallery-scene',description:'on a bathroom shelf'}
];
let activeProductId = null;
let productPageQuantity = 1;
let productPagePhoto = 0;
const homePageTitle = document.title;
const homePageDescription = $('meta[name="description"]').content;

function galleryPhoto(p,index,extra='') {
  const view=productPhotoViews[index];
  return `<div class="product-photo p${p.image} ${view.className} ${extra}" role="img" aria-label="${p.name}: ${view.description}"></div>`;
}
function showProduct(id,options={}) {
  const p=getProduct(id);
  if(!p)return showMissingProduct();
  const d=productPageDetails[id];
  activeProductId=id;productPageQuantity=1;productPagePhoto=0;
  $('#home-main').hidden=true;
  const page=$('#product-page');page.hidden=false;
  page.innerHTML=`
    <nav class="product-breadcrumb" aria-label="Breadcrumb"><a href="#shop" id="product-back">Shop all</a><span aria-hidden="true">/</span><span aria-current="page">${p.name}</span></nav>
    <div class="pdp-top">
      <section class="pdp-gallery" aria-label="${p.name} photos"><button class="gallery-main" id="gallery-enlarge" aria-label="Enlarge ${p.name} photo">${galleryPhoto(p,0)}<span class="gallery-enlarge-label">View full photo</span></button><div class="gallery-bottom"><div class="gallery-thumbnails" role="group" aria-label="Choose product photo">${productPhotoViews.map((view,index)=>`<button class="gallery-thumbnail ${index===0?'is-selected':''}" data-photo-index="${index}" aria-label="${view.label} photo" aria-pressed="${index===0}">${galleryPhoto(p,index)}<span>${view.label}</span></button>`).join('')}</div><span class="gallery-count" id="gallery-count" aria-live="polite">1 / 3</span></div></section>
      <section class="pdp-purchase" aria-labelledby="product-page-title"><span class="eyebrow">${d.category.toUpperCase()} · THE DAILY ESSENTIALS</span><h1 id="product-page-title" tabindex="-1">${p.name}</h1><p class="pdp-subtitle">${p.type}</p><p class="pdp-description">${p.description}</p><div class="pdp-price">${money(p.price)}<span>Concept price</span></div><div class="pdp-size"><span>Size</span><strong>${p.size}</strong></div><div class="pdp-buy-row"><div class="pdp-quantity" role="group" aria-label="Quantity"><button data-pdp-quantity="-1" aria-label="Decrease quantity" disabled>−</button><output id="pdp-quantity" aria-live="polite">1</output><button data-pdp-quantity="1" aria-label="Increase quantity">+</button></div><button class="button button-dark" id="pdp-add" data-pdp-add="${id}">Add to bag · ${money(p.price)}</button></div><p class="pdp-formula-note">Concept product. Final formula and product claims await verification.</p><dl class="pdp-facts"><div><dt>Texture</dt><dd>${d.texture}</dd></div><div><dt>Routine</dt><dd>${d.moment}</dd></div></dl><nav class="pdp-section-links" aria-label="Product information"><a href="#product-ingredients">Ingredients</a><a href="#product-use">How to use</a></nav></section>
    </div>
    <div class="pdp-information">
      <section class="pdp-ingredients" id="product-ingredients" aria-labelledby="ingredient-title"><div class="pdp-section-heading"><span class="eyebrow">FORMULA PREVIEW</span><h2 id="ingredient-title">What’s inside.</h2></div><div class="ingredient-content"><span class="verification-pending">Ingredient verification pending</span>${d.ingredientNames.length?`<ul class="ingredient-list">${d.ingredientNames.map(name=>`<li>${name}</li>`).join('')}</ul>`:''}<p>${p.ingredients}</p><p class="pdp-secondary-note">The full, verified ingredient list will appear here when the final product label is available.</p></div></section>
      <section class="pdp-use" id="product-use" aria-labelledby="use-title"><div class="pdp-section-heading"><span class="eyebrow">YOUR DAILY MOMENT</span><h2 id="use-title">Keep it simple.</h2><p>Suggested use for this product concept. Follow the final product label before use.</p></div><ol class="pdp-steps">${d.steps.map(([title,body])=>`<li><h3>${title}</h3><p>${body}</p></li>`).join('')}</ol></section>
    </div>
    <section class="pdp-related" aria-labelledby="related-title"><div class="pdp-section-heading"><span class="eyebrow">THE REST OF YOUR ROUTINE</span><h2 id="related-title">Keep good company.</h2></div><div class="related-products">${products.filter(other=>other.id!==id).map(other=>`<article class="related-product"><a href="?product=${other.id}" data-product="${other.id}" aria-label="View ${other.name}">${photo(other)}</a><div><a class="related-name" href="?product=${other.id}" data-product="${other.id}">${other.name}</a><p>${other.type}</p><span>${money(other.price)}</span></div><button class="add-button" data-add="${other.id}" aria-label="Add ${other.name} to bag">+</button></article>`).join('')}</div></section>`;
  document.title=`${p.name} — FORME`;
  $('meta[name="description"]').content=p.description;
  if(options.history!==false){const url=new URL(location.href);url.searchParams.set('product',id);url.hash='';history.pushState({product:id},'',url);}
  if(options.scroll!==false){window.scrollTo({top:0,behavior:'instant'});$('#product-page-title').focus({preventScroll:true});if(options.history===false&&location.hash.startsWith('#product-'))document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});}
}
function showMissingProduct(){
  activeProductId='missing';$('#home-main').hidden=true;$('#product-page').hidden=false;
  $('#product-page').innerHTML='<div class="product-not-found"><span class="eyebrow">LET’S FIND YOUR ESSENTIALS</span><h1>That product isn’t here.</h1><a href="#shop" class="button button-dark">Back to shop</a></div>';
  document.title='Product not found — FORME';
}
function showHome(hash='',options={}) {
  activeProductId=null;$('#product-page').hidden=true;$('#product-page').replaceChildren();$('#home-main').hidden=false;
  document.title=homePageTitle;$('meta[name="description"]').content=homePageDescription;
  if(options.history!==false){const url=new URL(location.href);url.searchParams.delete('product');url.hash=hash;history.pushState({},'',url);}
  if(options.scroll!==false){const target=hash&&hash!=='#'?document.getElementById(hash.replace(/^#/,'')):null;if(target)target.scrollIntoView({behavior:'instant'});else window.scrollTo({top:0,behavior:'instant'});}
}
function setProductPhoto(index){
  const p=getProduct(activeProductId);if(!p)return;
  productPagePhoto=(index+productPhotoViews.length)%productPhotoViews.length;
  $('#gallery-enlarge').innerHTML=galleryPhoto(p,productPagePhoto)+'<span class="gallery-enlarge-label">View full photo</span>';
  $('#gallery-enlarge').setAttribute('aria-label',`Enlarge ${p.name} ${productPhotoViews[productPagePhoto].label.toLowerCase()} photo`);
  $$('.gallery-thumbnail').forEach((button,i)=>{button.classList.toggle('is-selected',i===productPagePhoto);button.setAttribute('aria-pressed',String(i===productPagePhoto));});
  $('#gallery-count').textContent=`${productPagePhoto+1} / 3`;
}
function clearReviewDrafts(){for(const p of products){try{localStorage.removeItem('forme-review-draft:'+p.id);}catch{}}}
document.addEventListener('click',event=>{
  const link=event.target.closest('a[href^="#"]');
  if(activeProductId&&link&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){const hash=link.getAttribute('href');event.preventDefault();if(hash.startsWith('#product-')){document.getElementById(hash.slice(1))?.scrollIntoView({behavior:'smooth'});const url=new URL(location.href);url.hash=hash;history.replaceState({product:activeProductId},'',url);return;}showHome(hash);return;}
  const thumb=event.target.closest('[data-photo-index]');if(thumb){setProductPhoto(Number(thumb.dataset.photoIndex));return;}
  const quantity=event.target.closest('[data-pdp-quantity]');
  if(quantity){productPageQuantity=Math.max(1,Math.min(10,productPageQuantity+Number(quantity.dataset.pdpQuantity)));$('#pdp-quantity').textContent=productPageQuantity;$('[data-pdp-quantity="-1"]').disabled=productPageQuantity===1;$('[data-pdp-quantity="1"]').disabled=productPageQuantity===10;$('#pdp-add').textContent=`Add to bag · ${money(getProduct(activeProductId).price*productPageQuantity)}`;return;}
  const add=event.target.closest('[data-pdp-add]');if(add){addToBag(add.dataset.pdpAdd,productPageQuantity);return;}
  if(event.target.closest('#gallery-enlarge')){const p=getProduct(activeProductId);$('#gallery-zoom-content').innerHTML=galleryPhoto(p,productPagePhoto);$('#gallery-dialog').setAttribute('aria-label',`${p.name} full photo`);openDialog('#gallery-dialog');return;}
});
document.addEventListener('keydown',event=>{if(event.target.closest('.gallery-thumbnails')&&(event.key==='ArrowRight'||event.key==='ArrowLeft')){event.preventDefault();setProductPhoto(productPagePhoto+(event.key==='ArrowRight'?1:-1));$(`[data-photo-index="${productPagePhoto}"]`).focus();}});
window.addEventListener('popstate',()=>{const id=new URL(location.href).searchParams.get('product');if(id)showProduct(id,{history:false});else showHome(location.hash,{history:false});});
function initProductPages(){const id=new URL(location.href).searchParams.get('product');if(id)showProduct(id,{history:false});}

function renderBag(){$('#drawer-count').textContent=`(${bagCount()})`;if(!bagCount()){$('#bag-content').innerHTML='<div class="empty-state"><span class="empty-symbol" aria-hidden="true">✳</span><h3>A little room for good.</h3><p>Your daily essentials belong here.</p><button class="button button-dark" id="empty-shop">Explore the essentials</button></div>';return;}$('#bag-content').innerHTML=Object.entries(bag).map(([id,n])=>{const p=getProduct(id);return `<div class="bag-line"><button class="bag-thumb" data-product="${id}" aria-label="View ${p.name}" style="padding:0">${photo(p)}</button><div><div class="bag-line-top"><h3>${p.name}</h3><span>${money(p.price*n)}</span></div><p>${p.type} · ${p.size}</p><div class="quantity-row"><div class="quantity-control"><button data-quantity="${id}" data-change="-1" aria-label="Decrease ${p.name} quantity">−</button><span aria-label="Quantity ${n}">${n}</span><button data-quantity="${id}" data-change="1" aria-label="Increase ${p.name} quantity" ${n>=10?'disabled':''}>+</button></div><button class="remove" data-remove="${id}">Remove</button></div></div></div>`;}).join('')+`<div class="bag-totals"><div class="total-row"><span>Subtotal</span><span>${money(bagTotal())}</span></div><p>Demo checkout. No payment collected. Nothing ships.</p><button class="button button-dark" id="checkout-open">Continue to demo checkout</button><button class="text-button" id="continue-shopping" style="display:block;margin:18px auto;font-size:13px">Keep exploring</button></div>`;}
function showSearch(){renderSearch('');$('#search-input').value='';openDialog('#search-dialog');$('#search-input').focus();}
function renderSearch(query){const terms=normalSearch(query).split(/\s+/);const list=products.filter(p=>terms.every(t=>normalSearch(`${p.name} ${p.type} ${p.category} ${p.description} ${arabicSearchAliases[p.id]}`).includes(t)));$('#search-results').innerHTML=list.length?list.map(p=>`<button class="search-result" data-product="${p.id}">${photo(p)}<span><strong>${p.name}</strong><small>${p.type}</small></span><span>${money(p.price)}</span></button>`).join(''):'<p class="search-empty">No essentials found. Try “serum”, “cream” or “SPF”.</p>';}
let routineAnswers={};
function routineStep(step=0){if(step===0){routineAnswers={};$('#routine-content').innerHTML='<div class="question-progress"><span class="current"></span><span></span></div><span class="eyebrow">YOUR EVERYDAY EDIT</span><h2>How does your skin usually feel?</h2><div class="routine-options"><button class="routine-option" data-feel="dry">A little dry<span>Ready for an extra drink of hydration.</span></button><button class="routine-option" data-feel="balanced">Pretty balanced<span>Let’s keep a good thing going.</span></button><button class="routine-option" data-feel="oily">On the oily side<span>Light layers are my thing.</span></button></div>';}else{$('#routine-content').innerHTML='<div class="question-progress"><span class="current"></span><span class="current"></span></div><span class="eyebrow">ONE MORE THING</span><h2>When is your skincare moment?</h2><div class="routine-options"><button class="routine-option" data-time="morning">Morning person<span>A fresh start, before the day begins.</span></button><button class="routine-option" data-time="evening">Evening wind-down<span>A little care, after a long day.</span></button></div>';}}
function routineProducts(){const ids=['daily-dew',routineAnswers.feel==='oily'?'plump-up':'soft-reset'];if(routineAnswers.time==='morning')ids.push('day-shield');else if(routineAnswers.feel==='dry')ids.splice(1,0,'plump-up');return ids.map(getProduct);}
function routineResult(){const list=routineProducts();$('#routine-content').innerHTML=`<div class="routine-result"><span class="eyebrow">YOUR ${routineAnswers.time.toUpperCase()} EDIT</span><h2>A little good.<br>Just for you.</h2><p>A simple starting point based on your preferences.</p>${list.map((p,i)=>`<div class="routine-result-line">${photo(p)}<div><h3>${p.name}</h3><p>${i+1}. ${p.type}</p></div></div>`).join('')}<button class="button button-dark" id="add-routine">Add my edit · ${money(list.reduce((s,p)=>s+p.price,0))}</button><button class="text-button" id="restart-routine">Start again</button><p class="demo-note">Concept recommendations, not a skin assessment. Check final ingredients and suitability before trying any real product.</p></div>`;}
function showCheckout(){if(!bagCount())return;$('#bag-dialog').close();$('#checkout-dialog').classList.remove('is-confirmed');$('#checkout-dialog').setAttribute('aria-label','Demo checkout');$('#checkout-dialog .dialog-heading h2').textContent='Checkout';$('#checkout-content').innerHTML=`<p class="demo-note" style="margin:0 0 23px">Demo checkout — no payment details needed. Use sample information to try it.</p><div class="checkout-layout"><form class="checkout-form" id="checkout-form"><label class="field">Full name<input name="name" autocomplete="name" required maxlength="100" placeholder="Alex Morgan"></label><label class="field">Email<input name="email" type="email" autocomplete="email" required maxlength="150" placeholder="alex@example.com"></label><label class="field">Phone number (optional)<span class="phone-input"><span class="phone-prefix" id="phone-country" translate="no">+970</span><input name="phone" type="tel" inputmode="tel" pattern="[0-9]+" autocomplete="tel-national" maxlength="25" placeholder="591234567" aria-describedby="phone-country" data-palestine-phone></span></label><label class="field">Address<input name="address" autocomplete="street-address" required maxlength="200" placeholder="ABC ABC"></label><div class="field-row"><label class="field">City<input name="city" autocomplete="address-level2" required maxlength="100" placeholder="ABC ABC"></label><label class="field">PIN code<input name="postal" type="text" inputmode="numeric" pattern="[0-9]+" autocomplete="postal-code" required maxlength="15" placeholder="PIN code" title="Use digits only"></label></div><button class="button button-dark" type="submit">Place demo order · ${money(bagTotal())}</button></form><aside class="checkout-summary"><h3>Your good stuff</h3>${Object.entries(bag).map(([id,n])=>`<div class="checkout-item"><span>${getProduct(id).name} × ${n}</span><span>${money(getProduct(id).price*n)}</span></div>`).join('')}<div class="checkout-item"><span>Demo shipping</span><span>${money(0)}</span></div><div class="total-row"><span>Total</span><strong>${money(bagTotal())}</strong></div><p class="demo-note">Illustrative prices. Nothing will be charged or shipped.</p></aside></div>`;openDialog('#checkout-dialog');}
function htmlText(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function showOrderConfirmation(form) {
  if (!form.reportValidity()) return;
  const fields = new FormData(form);
  const value = name => String(fields.get(name) || '').trim();
  const customer = {name:value('name'), email:value('email'), phone:formatPalestinePhone(value('phone')), address:value('address'), city:value('city'), postal:value('postal')};
  const items = Object.entries(bag).map(([id,quantity]) => ({product:getProduct(id),quantity}));
  if (!items.length) return;
  const total = items.reduce((sum,item) => sum + item.product.price * item.quantity, 0);
  const number = 'FM-' + crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8,'0').toUpperCase();
  const date = new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric'}).format(new Date());
  const dialog = $('#checkout-dialog');
  dialog.classList.add('is-confirmed');
  dialog.setAttribute('aria-label','Order confirmation preview');
  $('#checkout-dialog .dialog-heading h2').textContent = 'Order confirmation';
  $('#checkout-content').innerHTML = `
    <div class="order-success receipt">
      <div class="confirmation-hero">
        <span class="confirmation-icon" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="m8 16 5.5 5.5L24 10.5"/></svg></span>
        <div><span class="eyebrow">THANK YOU FOR YOUR ORDER</span><h2 id="confirmation-title" tabindex="-1">Order placed.</h2><p>Thanks, ${htmlText(customer.name.split(/\s+/)[0])}. Here’s your order summary.</p></div>
      </div>
      <div class="receipt-meta"><span>Order <strong>${number}</strong></span><span>${date} <span class="receipt-preview">PREVIEW</span></span></div>
      <ol class="order-progress" aria-label="Order progress preview"><li aria-current="step"><span class="progress-marker" aria-hidden="true">✓</span><span>Order placed</span></li><li><span class="progress-marker" aria-hidden="true"></span><span>Preparing</span></li><li><span class="progress-marker" aria-hidden="true"></span><span>On its way</span></li></ol>
      <div class="receipt-grid">
        <section class="receipt-summary" aria-labelledby="receipt-summary-title"><h3 id="receipt-summary-title">Your essentials</h3><div class="receipt-items">${items.map(({product:p,quantity})=>`<div class="receipt-item">${photo(p)}<div class="receipt-item-info"><strong>${p.name}</strong><span>${p.size} · Qty ${quantity}</span></div><span class="receipt-item-price">${money(p.price*quantity)}</span></div>`).join('')}</div><dl class="receipt-totals"><div><dt>Subtotal</dt><dd>${money(total)}</dd></div><div><dt>Delivery</dt><dd>${money(0)}</dd></div><div class="receipt-total"><dt>Order total</dt><dd>${money(total)}</dd></div></dl></section>
        <section class="receipt-delivery" aria-labelledby="receipt-delivery-title"><h3 id="receipt-delivery-title">Delivery details</h3><address><strong>${htmlText(customer.name)}</strong><span>${htmlText(customer.address)}</span><span>${htmlText(customer.city)} · ${htmlText(customer.postal)}</span></address><div class="receipt-contact"><span class="receipt-contact-label">Contact</span><span>${htmlText(customer.email)}</span>${customer.phone?`<span>${htmlText(customer.phone)}</span>`:''}</div><p class="receipt-payment">Payment: preview only</p></section>
      </div>
      <div class="order-notification"><strong>WE WILL NOTIFY YOU MORE ON YOUR EMAIL OR PHONE NUMBER</strong></div>
      <button class="button button-dark" id="order-done">Continue shopping</button>
    </div>`;
  bag = {};
  saveBag();
  dialog.scrollTop = 0;
  $('#confirmation-title').focus({preventScroll:true});
}

document.addEventListener('click',e=>{const close=e.target.closest('[data-close]');if(close){close.closest('dialog').close();return;}const add=e.target.closest('[data-add]');if(add){addToBag(add.dataset.add);return;}const product=e.target.closest('[data-product]');if(product){if(product.tagName==='A'&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return;e.preventDefault();if($('#search-dialog').open)$('#search-dialog').close();if($('#bag-dialog').open)$('#bag-dialog').close();showProduct(product.dataset.product);return;}const quantity=e.target.closest('[data-quantity]');if(quantity){const id=quantity.dataset.quantity;const next=(bag[id]||0)+Number(quantity.dataset.change);if(next<=0)delete bag[id];else bag[id]=Math.min(10,next);saveBag();const replacement=$(`[data-quantity="${id}"][data-change="${quantity.dataset.change}"]`);(replacement||$('#bag-dialog .close-button')).focus();return;}const remove=e.target.closest('[data-remove]');if(remove){delete bag[remove.dataset.remove];saveBag();$('#bag-dialog .close-button').focus();return;}const filter=e.target.closest('[data-filter]');if(filter){activeFilter=filter.dataset.filter;$$('.filter').forEach(b=>{b.classList.toggle('active',b===filter);b.setAttribute('aria-pressed',String(b===filter));});renderProducts();return;}if(e.target.closest('#empty-shop')||e.target.closest('#continue-shopping')){$('#bag-dialog').close();if(activeProductId)showHome('#shop');else $('#shop').scrollIntoView();}if(e.target.closest('#checkout-open'))showCheckout();const feel=e.target.closest('[data-feel]');if(feel){routineAnswers.feel=feel.dataset.feel;routineStep(1);$('.routine-option',$('#routine-dialog')).focus();}const time=e.target.closest('[data-time]');if(time){routineAnswers.time=time.dataset.time;routineResult();$('#add-routine').focus();}if(e.target.closest('#restart-routine'))routineStep();if(e.target.closest('#add-routine')){const list=routineProducts();for(const p of list)bag[p.id]=Math.min(10,(bag[p.id]||0)+1);saveBag();$('#routine-dialog').close();openDialog('#bag-dialog');notify('Your daily edit is in the bag.');}if(e.target.closest('#order-done')){$('#checkout-dialog').close();if(activeProductId)showHome('#shop');else $('#shop').scrollIntoView();}});
$('#bag-open').addEventListener('click',()=>{renderBag();openDialog('#bag-dialog');});$('#search-open').addEventListener('click',showSearch);$('#search-input').addEventListener('input',e=>renderSearch(e.target.value));$('#sort').addEventListener('change',e=>{activeSort=e.target.value;renderProducts();});$('#routine-open').addEventListener('click',()=>{routineStep();openDialog('#routine-dialog');});$('#privacy-open').addEventListener('click',()=>openDialog('#privacy-dialog'));$('#clear-data').addEventListener('click',()=>{bag={};try{localStorage.removeItem('forme-bag');}catch{}saveBag();clearReviewDrafts();notify('Your saved data has been cleared.');});
document.addEventListener('beforeinput', event => {
  if (event.target.matches('#checkout-form input[name="postal"]') && event.inputType === 'insertText' && event.data && /[^0-9٠-٩۰-۹]/.test(event.data)) {
    event.preventDefault();
  }
});
document.addEventListener('input', event => {
  if (!event.target.matches('#checkout-form input[name="postal"]')) return;
  const field = event.target;
  const original = field.value;
  const digits = latinDigits(original).replace(/\D/g, '');
  if (original === digits) return;
  const cursor = latinDigits(original.slice(0, field.selectionStart ?? original.length)).replace(/\D/g, '').length;
  field.value = digits;
  field.setSelectionRange(cursor, cursor);
});

document.addEventListener('submit',e=>{if(e.target.id==='newsletter-form'){e.preventDefault();$('#newsletter-status').textContent='You’re on the demo list. No email was sent.';e.target.reset();}if(e.target.id==='checkout-form'){e.preventDefault();showOrderConfirmation(e.target);}});
$$('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target===d){const rect=d.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)d.close();}});});
$('#year').textContent=new Date().getFullYear();renderProducts();saveBag();

initProductPages();

initLanguage();
